import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { motion, reduce } from '../config/motion'
import { features } from '../config/site'
import { SWORD_SRC, SWORD_NATURAL_ANGLE_DEG, SWORD_SIZE, SWORD_TIP_OFFSET, spring } from '../config/sword'
import { input, ripple, set, useSite } from '../store'
import s from '../styles/site.module.css'

// @section SWORD_CURSOR
export function Sword() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current!
    const chip = root.querySelector('span')!
    const blade = root.querySelector('svg')!
    const fine = matchMedia('(pointer:fine)')
    let x = -200,
      y = -200,
      vx = 0,
      vy = 0,
      lean = 0,
      activity = 0,
      wake = 0,
      frame = 0,
      press = false
    let mobile = false,
      originX = 0,
      originY = 0,
      scrolled = false
    let magnet: HTMLElement | null = null
    const after = Array.from({ length: spring.trail }, () => {
      const trail = blade.cloneNode(true) as SVGSVGElement
      trail.querySelector('defs')?.remove()
      trail.querySelector('rect')?.remove()
      root.prepend(trail)
      return trail
    })
    const history: string[] = []
    const show = (value: boolean) => {
      document.documentElement.classList.toggle(s.custom, value)
      root.hidden = !value
    }
    const move = (e: PointerEvent) => {
      const dx = e.clientX - input.x,
        dy = e.clientY - input.y
      const jump = input.x < 0
      input.x = e.clientX
      input.y = e.clientY
      if (!jump && (wake += Math.hypot(dx, dy)) > spring.wake) {
        ripple(input.x, input.y, 0.13)
        wake = 0
      }
      if (mobile && Math.hypot(input.x - originX, input.y - originY) > 12) scrolled = true
      if (!features.sword || !fine.matches || e.pointerType === 'touch' || reduce()) {
        show(false)
        return
      }
      if (jump || root.hidden) {
        x = input.x
        y = input.y
      }
      show(true)
      activity = performance.now()
      const el = e.target as HTMLElement
      const target = el.closest<HTMLElement>('[data-label],a,button,input,select,summary,[data-drag]')
      const label =
        target?.dataset.label ||
        (target?.hasAttribute('data-drag')
          ? 'Drag'
          : target
            ? 'Open'
            : el.closest('p,h1,h2,h3,blockquote')
              ? 'text'
              : '')
      if (label !== useSite.getState().mode) {
        set({ mode: label })
        chip.textContent = label === 'text' ? '' : label
      }
      const next = target?.matches('button,a') && target.offsetWidth < 310 ? target : null
      if (magnet && magnet !== next) gsap.to(magnet, { x: 0, y: 0, duration: 0.35, overwrite: 'auto' })
      magnet = next
      if (next) {
        const box = next.getBoundingClientRect()
        gsap.to(next, {
          x: (input.x - box.left - box.width / 2) * 0.065,
          y: (input.y - box.top - box.height / 2) * 0.15,
          duration: motion.magnet,
          overwrite: 'auto',
        })
      }
      if (!frame) frame = requestAnimationFrame(loop)
    }
    function loop(now: number) {
      frame = 0
      if (root.hidden || document.hidden || reduce()) {
        show(false)
        return
      }
      const mode = useSite.getState().mode
      vx = (vx + (input.x - x) * spring.tension) * spring.damping
      vy = (vy + (input.y - y) * spring.tension) * spring.damping
      x += vx
      y += vy
      const speed = Math.hypot(vx, vy)
      const idle = now - activity
      const aim = mode === 'Drag' ? 180 : mode && mode !== 'text' ? 143 : 133
      lean +=
        (Math.max(-spring.maxLean, Math.min(spring.maxLean, (-vx + vy * 0.7) * 1.9)) +
          input.v * 12 -
          lean) *
        0.18
      const scale = mode === 'text' ? 0.76 : mode ? 1.15 : 1
      const angle = aim - SWORD_NATURAL_ANGLE_DEG + lean + (press ? -24 : 0) + Math.sin(now * 0.002) * 1.6
      const tx = mode || press ? input.x : x,
        ty = mode || press ? input.y : y
      const pose = 'translate3d(' + tx + 'px,' + ty + 'px,0) rotate(' + angle + 'deg) scale(' + scale + ')'
      blade.style.transform = pose
      blade.style.opacity = mode === 'text' ? '.48' : '1'
      chip.style.transform =
        'translate(' +
        (input.x + (input.x > innerWidth - 155 ? -chip.offsetWidth - 18 : 16)) +
        'px,' +
        (input.y + (input.y > innerHeight - 50 ? -37 : 13)) +
        'px)'
      after.forEach((trail, i) => {
        trail.style.transform = history[i] || pose
        trail.style.opacity = String(Math.min(0.36, speed / 75) * (1 - i / after.length))
      })
      history.unshift(pose)
      history.length = spring.trail
      if (idle > motion.idle) {
        blade
          .querySelector('rect')
          ?.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(390px)' }], 750)
        activity = now
      }
      frame = requestAnimationFrame(loop)
    }
    function down(e: PointerEvent) {
      if (!e.isPrimary || reduce()) return
      originX = e.clientX
      originY = e.clientY
      scrolled = false
      mobile = e.pointerType === 'touch'
      press = true
      ripple(e.clientX, e.clientY)
      if (mobile) show(false)
    }
    function release(e: PointerEvent) {
      press = false
      if (scrolled || !e.isPrimary || reduce() || !features.sword) return
      const a = e.clientX,
        b = e.clientY
      x = a
      y = b
      vx = vy = 0
      ripple(a, b, 1.45)
      if (!root.hidden)
        blade.animate(
          [{ rotate: '-26deg' }, { rotate: '62deg', offset: 0.55 }, { rotate: '0deg' }],
          motion.slash,
        )
      const slash = document.createElement('i')
      slash.className = s.slash
      slash.style.left = a + 'px'
      slash.style.top = b + 'px'
      document.body.append(slash)
      slash.animate(
        [
          { opacity: 0, transform: 'rotate(-75deg) scale(.25)' },
          { opacity: 1, offset: 0.32 },
          { opacity: 0, transform: 'rotate(10deg) scale(1.2)' },
        ],
        motion.fade,
      ).onfinish = () => slash.remove()
      for (let i = 0; i < 9; i++) {
        const spark = document.createElement('i')
        spark.className = s.spark
        spark.style.left = a + 'px'
        spark.style.top = b + 'px'
        document.body.append(spark)
        spark.animate(
          [
            { opacity: 1 },
            {
              opacity: 0,
              transform: 'rotate(' + i * 40 + 'deg) translateX(' + (20 + Math.random() * 48) + 'px)',
            },
          ],
          motion.fade,
        ).onfinish = () => spark.remove()
      }
    }
    const refresh = () => {
      if (root.hidden || input.x < 0) return
      const el = document.elementFromPoint(input.x, input.y)
      const target = el?.closest<HTMLElement>('[data-label],a,button,input,select,summary,[data-drag]')
      const label =
        target?.dataset.label || (target?.hasAttribute('data-drag') ? 'Drag' : target ? 'Open' : '')
      if (label !== useSite.getState().mode) {
        set({ mode: label })
        chip.textContent = label
      }
    }
    const leave = () => show(false)
    const cancel = () => {
      press = false
    }
    window.addEventListener('scrollend', refresh)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointercancel', cancel)
    window.addEventListener('pointerup', release)
    document.addEventListener('mouseleave', leave)
    window.addEventListener('keydown', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scrollend', refresh)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', cancel)
      document.removeEventListener('mouseleave', leave)
      window.removeEventListener('keydown', leave)
    }
  }, [])
  const tip = { x: 163 + SWORD_TIP_OFFSET.x, y: 160 + SWORD_TIP_OFFSET.y }
  return (
    <div ref={ref} hidden className={s.cursor} aria-hidden="true">
      <svg width={SWORD_SIZE} height={(SWORD_SIZE * 320) / 326} viewBox={tip.x + ' ' + tip.y + ' 326 320'}>
        <defs>
          <clipPath id="steel">
            <path d="M12 312 Q11 310 14 309 C79 281 150 209 243 92 L222 82 Q214 78 206 84 Q202 73 212 67 Q214 60 222 58 Q219 68 227 71 L249 83 L304 12 Q308 5 313 10 Q317 13 311 19 L259 89 L282 102 Q291 106 298 101 Q300 109 292 115 Q290 125 281 128 Q283 117 274 112 L255 101 C206 165 144 254 91 295 Q63 319 12 312Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#steel)">
          <image href={SWORD_SRC} width="326" height="320" />
          <rect x="-50" y="0" width="33" height="330" fill="#fff" opacity=".8" />
        </g>
        <path
          d="M12 312Q63 319 91 295C144 254 206 165 255 101"
          stroke="#ffac66"
          fill="none"
          strokeWidth="6"
        />
        <circle cx={tip.x} cy={tip.y} r="8" fill="#fff3d6" />
      </svg>
      <span />
    </div>
  )
}
// @end SWORD_CURSOR
