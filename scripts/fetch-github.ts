import { writeFileSync } from 'node:fs'
import { GITHUB_USERNAME as username } from '../src/config/site'
import { getPublicProfile, type Snapshot } from '../src/data/github'
const data = await getPublicProfile(username)
let calendar: Snapshot['calendar'] = []
const token = process.env.GITHUB_TOKEN
if (token) {
  const resp = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query:
        'query($login:String!){ user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}',
      variables: { login: username },
    }),
  })
  const result = await resp.json()
  for (const week of result.data.user.contributionsCollection.contributionCalendar.weeks)
    for (const d of week.contributionDays)
      calendar.push({ date: d.date, level: Math.min(4, Math.ceil(Math.sqrt(d.contributionCount))) })
} else {
  const response = await fetch('https://github.com/users/' + username + '/contributions')
  const html = await response.text()
  for (const [tag] of html.matchAll(/<td[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = tag.match(/data-date="([^"]+)"/)?.[1],
      intensity = tag.match(/data-level="([0-4])"/)?.[1]
    if (date && intensity) calendar.push({ date, level: Number(intensity) })
  }
}
if (!calendar.length) throw Error('Calendar unavailable. Use a GitHub token for GraphQL.')
writeFileSync('src/data/github.fallback.json', JSON.stringify({ ...data, calendar }, null, 2))
console.log('Public repos', data.repos.length, 'Calendar days', calendar.length)
