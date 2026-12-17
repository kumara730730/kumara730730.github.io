import { tracks } from '../data/tracks'
import { input, set, useSite } from '../store'

export const audio = new Audio()
audio.preload = 'none'
let context: AudioContext | undefined, analyser: AnalyserNode | undefined, gain: GainNode | undefined
let volume = tracks[0]?.volume ?? 0.18
let fade = 0,
  level = 1
try {
  set({ muted: localStorage.getItem('ember-mute') === 'yes' })
} catch {}
function apply() {
  const v = useSite.getState().muted ? 0 : volume * level
  if (gain) gain.gain.value = v
  else audio.volume = v
}
export function soundLevel(v?: number) {
  if (v !== undefined) {
    volume = v
    apply()
  }
  return volume
}
export const bands = new Uint8Array(64)
export function sample() {
  analyser?.getByteFrequencyData(bands)
  input.bass = (bands[1] + bands[2]) / 510
}
audio.addEventListener('pause', () => {
  set({ playing: false })
  cancelAnimationFrame(fade)
  input.bass = 0
})
audio.addEventListener('play', () => set({ playing: true }))
audio.addEventListener('ended', () => audioAction('next'))
export function audioAction(action: 'next' | 'prev' | 'toggle' | 'play' | 'mute') {
  const state = useSite.getState()
  if (!tracks.length) return
  if (action === 'mute') {
    set({ muted: !state.muted })
    apply()
    try {
      localStorage.setItem('ember-mute', state.muted ? 'no' : 'yes')
    } catch {}
    return
  }
  if (action === 'toggle' && !audio.paused) {
    audio.pause()
    return
  }
  const offset = action === 'next' ? 1 : action === 'prev' ? -1 : 0
  const i = (state.track + offset + tracks.length) % tracks.length
  const song = tracks[i]
  if (!context && window.AudioContext) {
    try {
      context = new AudioContext()
      analyser = context.createAnalyser()
      analyser.fftSize = 128
      gain = context.createGain()
      context.createMediaElementSource(audio).connect(analyser).connect(gain).connect(context.destination)
    } catch {
      gain = undefined
    }
  }
  void context?.resume()
  if (!audio.src || offset || audio.error) {
    set({ track: i })
    audio.src = song.src
    audio.loop = song.loop ?? false
  }
  if (audio.ended) audio.currentTime = 0
  level = 0
  apply()
  audio
    .play()
    .then(() => {
      const start = performance.now()
      const step = (t: number) => {
        level = Math.min(1, Math.max(0, (t - start) / 400))
        apply()
        if (level < 1) fade = requestAnimationFrame(step)
      }
      cancelAnimationFrame(fade)
      fade = requestAnimationFrame(step)
    })
    .catch((e) => {
      if (e.name !== 'AbortError') {
        set({ playing: false, player: true })
        audio.dispatchEvent(new Event('unavailable'))
      }
    })
}
