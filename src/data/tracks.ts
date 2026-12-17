import local from '../../audio/portfolio/music.json'
export type Track = {
  title: string
  artist: string
  credit: string
  src: string
  cover?: string
  license: string
  url?: string
  volume?: number
  loop?: boolean
}
// TODO_REPLACE Optional original instrumentals for the distributed build.
export const tracks: Track[] = [
  ...(import.meta.env.DEV && local.file
    ? [
        {
          ...local,
          src: '/audio/portfolio/' + encodeURIComponent(local.file),
          credit: 'Original on YouTube',
          url: local.youtubeUrl,
          volume: local.defaultVolume,
          license: 'Local preview only',
        },
      ]
    : []),
  {
    title: 'Afterglow',
    artist: 'Portfolio sessions',
    src: '/audio/afterglow.wav',
    credit: 'Original instrumental',
    license: 'Original synthesis',
  },
  {
    title: 'Night train',
    artist: 'Portfolio sessions',
    src: '/audio/night-train.wav',
    credit: 'Original instrumental',
    license: 'Original synthesis',
  },
]
