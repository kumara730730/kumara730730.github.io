export type Image = { src: string; caption: string }
type Chapter =
  | { type: 'problem' | 'solution'; title: string; body: string }
  | { type: 'architecture'; nodes: string[] }
  | { type: 'screens'; images: Image[] }
  | { type: 'features'; entries: { title: string; body: string; src: string }[] }
  | { type: 'metrics'; items: [number, string][] }
export type Project = {
  slug: string
  title: string
  tagline: string
  year: string
  role: string
  team?: string
  stack: string[]
  links: { live: string; github?: string; demo?: string }
  cover: string
  previewImage: string
  previewVideo?: string
  modelType: 'laptop' | 'phone' | 'browser' | 'glb'
  glb?: string
  accent: string
  chapters: Chapter[]
}
const f1 = '/assets/f1.webp',
  grid = '/assets/classification.webp',
  car = import.meta.env.VITE_F1_COVER || '/assets/f1-grid.webp'
const watch = '/assets/watch.webp',
  demo = '/assets/demo.webp',
  answer = '/assets/answer.webp',
  source = '/assets/source.webp'
// TODO_REPLACE Add team credits and public source links when confirmed. Years indicate preview editions.
export const projects: Project[] = [
  {
    slug: 'f1-specialist',
    title: 'F1 Specialist',
    year: '2026',
    role: 'Developer',
    stack: ['Python', 'JavaScript', 'OpenF1', 'Jolpica'],
    tagline: 'Explore race results, compare driver pace, and inspect telemetry lap by lap.',
    links: { live: 'https://f1-specialist.vercel.app/' },
    cover: car,
    previewImage: f1,
    modelType: 'laptop',
    accent: '#fa5d38',
    chapters: [
      {
        type: 'problem',
        title: 'The finish order hides the pace.',
        body: 'A classification tells you who crossed the line first. To understand a gap, you need to see when it opened, who had already stopped and where each driver found time.',
      },
      {
        type: 'solution',
        title: 'Start with a race. End at a corner.',
        body: 'Race Explorer links the results table to a pace comparison for up to four drivers. Choose a lap to follow speed around the circuit, then check pit stops and conditions for context.',
      },
      {
        type: 'architecture',
        nodes: ['Jolpica & OpenF1', 'Python race API', 'Driver selection', 'Lap comparison'],
      },
      {
        type: 'screens',
        images: [
          { src: f1, caption: 'Select a season and a race' },
          { src: grid, caption: 'Australian Grand Prix 2026 · Classification' },
        ],
      },
      {
        type: 'features',
        entries: [
          {
            title: 'Race selection',
            body: 'The calendar groups completed races by season, starting with 2022. Each event opens on the classification.',
            src: f1,
          },
          {
            title: 'Compare drivers',
            body: 'The podium and results table share a selection. Choose drivers once to compare their laps in the same race.',
            src: grid,
          },
        ],
      },
      {
        type: 'metrics',
        items: [
          [58, 'Recorded laps per driver'],
          [2, 'Drivers in the saved comparison'],
          [4, 'Drivers supported per comparison'],
        ],
      },
    ],
  },
  {
    slug: 'watch-ai',
    title: 'Watch AI',
    year: '2026',
    role: 'Developer',
    stack: ['TypeScript', 'Next.js', 'Gemini', 'SQLite'],
    tagline: 'Ask questions across documents and open the source passage behind an answer.',
    links: {
      live: 'https://watch-seven-beta.vercel.app/',
      demo: 'https://watch-seven-beta.vercel.app/demo',
    },
    cover: watch,
    previewImage: watch,
    modelType: 'browser',
    accent: '#adbcff',
    chapters: [
      {
        type: 'problem',
        title: 'A confident answer can hide an old policy.',
        body: 'Two versions of a policy may give different figures. Readers need a quick way to tell which document supports each claim.',
      },
      {
        type: 'solution',
        title: 'Keep the evidence with the answer.',
        body: 'Watch AI ranks passages by similarity and attaches a snapshot to each citation. The browser workspace keeps its collection in the current tab. The local Windows edition stores it in SQLite. The guided demo uses fictional documents and predefined answers.',
      },
      {
        type: 'architecture',
        nodes: ['Text & Markdown', 'Passage vectors', 'Ranked excerpts', 'Cited answer'],
      },
      {
        type: 'screens',
        images: [
          { src: demo, caption: 'Choose a sample question' },
          { src: answer, caption: 'Compare the two policies' },
          { src: source, caption: 'Inspect the highlighted passage' },
        ],
      },
      {
        type: 'features',
        entries: [
          {
            title: 'Compare policy versions',
            body: 'In the ExampleCo demo, the retention period for closed cases fell from 36 months to 24. The export window fell from 90 days to 30.',
            src: answer,
          },
          {
            title: 'Open the source',
            body: 'Citation [1] opens section 4.2 of the 2023 policy. The highlighted text includes the exception for records under legal hold.',
            src: source,
          },
        ],
      },
      {
        type: 'metrics',
        items: [
          [3, 'Demo collections'],
          [2, 'Policies compared'],
          [6, 'Maximum excerpts per request in the hosted design'],
        ],
      },
    ],
  },
]
