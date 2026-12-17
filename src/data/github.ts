export type Repo = {
  name: string
  description: string | null
  language: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  updated_at: string
  fork: boolean
}
export type Snapshot = {
  username: string
  fetched: number
  followers: number
  repos: Repo[]
  calendar: { date: string; level: number }[]
}
export async function getPublicProfile(username: string) {
  const get = async (suffix: string) => {
    const r = await fetch('https://api.github.com/users/' + username + suffix, {
      signal: AbortSignal.timeout(12000),
    })
    if (!r.ok) throw Error('GitHub returned ' + r.status)
    return r.json()
  }
  const [user, repos] = await Promise.all([get(''), get('/repos?per_page=100&sort=updated')])
  return {
    username,
    fetched: Date.now(),
    followers: Number(user.followers),
    repos: (repos as Repo[]).map(
      ({ name, description, language, html_url, stargazers_count, forks_count, updated_at, fork }) => ({
        name,
        description,
        language,
        html_url,
        stargazers_count,
        forks_count,
        updated_at,
        fork,
      }),
    ),
  }
}
