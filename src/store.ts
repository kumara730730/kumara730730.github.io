import { dust } from './config/particles'
import { create } from 'zustand'
import { features } from './config/site'
import { projects } from './data/projects'
export const route = () => projects.find((p) => location.hash === '#work/' + p.slug)
function introduced() {
  if (!features.intro || location.hash) return true
  try {
    return !!sessionStorage.getItem('ember-entered')
  } catch {
    return false
  }
}
export const useSite = create(() => ({
  entered: introduced(),
  menu: false,
  current: route(),
  active: 0,
  mode: '',
  ready: false,
  loaded: [] as number[],
  track: 0,
  playing: false,
  muted: false,
  player: false,
  picture: null as { src: string; caption: string } | null,
}))
export const set = useSite.setState
export const input = {
  x: -999,
  y: -999,
  v: 0,
  bass: 0,
  phase: 0,
  ripples: [] as { x: number; y: number; t: number; s: number }[],
}
export const ripple = (x: number, y: number, s = 1) => {
  input.ripples.unshift({ x, y, s, t: performance.now() / 1000 })
  input.ripples.length = Math.min(dust.count, input.ripples.length)
}
