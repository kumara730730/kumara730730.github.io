export const motion = {
  intro: 4.4,
  sceneDelay: 380,
  stagger: 0.035,
  reveal: 0.85,
  wipe: 0.41,
  scroll: 1.12,
  magnet: 0.18,
  out: 'expo.out',
  inOut: 'power4.inOut',
  snap: 'cubic-bezier(.2,.85,.25,1)',
  slash: 180,
  fade: 400,
  idle: 6000,
  preview: 0.13,
  chapterVh: 100,
}
export const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
