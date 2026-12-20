import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'

gsap.registerPlugin(Draggable, InertiaPlugin)

export function attachDrag(el: HTMLElement, count: number, select: (index: number) => void) {
  const step = () =>
    el.firstElementChild!.getBoundingClientRect().width + parseFloat(getComputedStyle(el).gap)
  const snap = (x: number) => Math.max(0, Math.min(count - 1, Math.round(-x / step())))
  const ctx = gsap.context(() => {
    Draggable.create(el, {
      type: 'x',
      inertia: true,
      edgeResistance: 0.7,
      bounds: el.parentElement!,
      snap: (val) => -snap(val) * step(),
      onThrowComplete() {
        select(snap(this.x))
      },
    })
  })
  return () => ctx.revert()
}
