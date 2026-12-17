import { GITHUB_USERNAME } from '../config/site'
export const profile = {
  name: 'Praveen Kumar B Hegde',
  signature: 'Praveen Kumar',
  role: 'Software developer',
  availability: 'Open to work',
  location: 'Bengaluru, IN',
  study: 'Information Science & Engineering student in Bengaluru',
  positioning:
    'I build software for exploring Formula 1 telemetry, finding answers across documents, and making everyday workflows more reliable.',
  bio: 'I’m an Information Science & Engineering student in Bengaluru. I completed CS50x and started building projects around things I wanted to understand better, from how two drivers approach the same corner to how a document search tool can show the evidence behind an answer.',
  focus: 'I mainly work with Python and Java, and I practice data structures in C.',
  quote: 'I like building tools that let people check the answer for themselves.',
  photo: '/assets/my image.jpeg',
  resume: '/Praveen-Kumar-B-Hegde.pdf',
  email: 'kumara730730@gmail.com',
  github: 'https://github.com/' + GITHUB_USERNAME,
  linkedin: 'https://www.linkedin.com/in/praveenkumarbhegde',
}
export const socials = [
  ['GitHub', profile.github],
  ['LinkedIn', profile.linkedin],
  ['Email', 'mailto:' + profile.email],
]
