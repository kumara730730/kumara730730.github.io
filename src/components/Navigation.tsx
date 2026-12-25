import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { ArrowDownToLine, X } from 'lucide-react'
import { features, sections } from '../config/site'
import { motion, reduce } from '../config/motion'
import { profile, socials } from '../data/profile'
import { input, ripple, route, set, useSite } from '../store'
import { projects } from '../data/projects'
import s from '../styles/site.module.css'
gsap.registerPlugin(ScrollTrigger, SplitText)

export const num = (i: number) => String(i + 1).padStart(2, '0')
export function Socials() {
  return (
    <div className={s.socials}>
      {socials.map(([name, url]) => (
        <a key={name} href={url} data-label="Open" target="_blank" rel="noopener noreferrer">
          {name} ↗
        </a>
      ))}
    </div>
  )
}
export function Signature() {
  return <span className={s.signature}>{profile.signature}</span>
}
export function Resume({ short = false }) {
  return (
    <a className={s.resume} data-label="Save" download href={profile.resume}>
      {short ? 'Résumé' : 'Download résumé'}
      <ArrowDownToLine size={15} />
    </a>
  )
}

// @section PAGE_TRANSITIONS
let lenis: Lenis | undefined
let locked = false
let previousFocus: HTMLElement | null = null
export function wipe(change: () => void, from?: DOMRect, src?: string) {
  if (locked) return
  if (reduce()) {
    change()
    return
  }
  locked = true
  const cut = document.getElementById('wipe')!
  const unlock = () => {
    locked = false
    gsap.set(cut, { clearProps: 'all' })
  }
  gsap
    .timeline({ onComplete: unlock, onInterrupt: unlock })
    .fromTo(cut, { x: 0, xPercent: -105 }, { xPercent: 0, duration: motion.wipe, ease: motion.inOut })
    .call(() => {
      change()
      ripple(innerWidth * 0.55, innerHeight * 0.5, 2)
      if (!from || !from.width || !src) return
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const to = document.querySelector('[data-cover]')?.getBoundingClientRect()
          if (!to) return
          const img = new Image()
          img.src = src
          Object.assign(img.style, {
            position: 'fixed',
            pointerEvents: 'none',
            zIndex: 102,
            objectFit: 'cover',
            borderRadius: '16px',
          })
          document.body.append(img)
          gsap.fromTo(
            img,
            { top: from.top, left: from.left, width: from.width, height: from.height },
            {
              top: to.top,
              left: to.left,
              width: to.width,
              height: to.height,
              duration: 0.65,
              ease: motion.out,
              onComplete: () => img.remove(),
            },
          )
        }),
      )
    })
    .to(cut, { xPercent: 105, duration: motion.wipe, ease: motion.inOut })
}
function land(y?: number) {
  const current = route()
  set({ current, menu: false, picture: null })
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      lenis?.resize()
      const target = current
        ? document.getElementById('case')
        : document.getElementById(location.hash.slice(1) || 'home')
      const top =
        y ??
        (current || !target
          ? 0
          : target.getBoundingClientRect().top +
            scrollY -
            (target.id === 'work' ? 0 : document.querySelector('header')?.offsetHeight || 0))
      lenis?.scrollTo(top, { immediate: true, force: true })
      window.scrollTo(0, top)
      const focus =
        y != null
          ? previousFocus?.isConnected
            ? previousFocus
            : previousFocus?.dataset.project
              ? document.querySelector<HTMLElement>(
                  '[data-project="' + previousFocus.dataset.project + '"]',
                )
              : document.getElementById('model')
          : target
      focus?.focus({ preventScroll: true })
    }),
  )
}
export function navigate(id: string, element?: HTMLElement) {
  const project = projects.find((p) => id === 'work/' + p.slug)
  const rect =
    element?.querySelector('[data-preview]')?.getBoundingClientRect() ?? element?.getBoundingClientRect()
  if (!useSite.getState().current && project) {
    previousFocus = element?.querySelector<HTMLElement>('[data-project]') ?? element ?? null
    history.replaceState({ y: scrollY }, '')
  }
  wipe(
    () => {
      const replace = project && useSite.getState().current
      history[replace ? 'replaceState' : 'pushState']({ case: !!project }, '', '#' + id)
      land()
    },
    project ? rect : undefined,
    project?.cover,
  )
}
export const closeCase = () => (history.state?.case ? history.back() : navigate('projects'))
// @end PAGE_TRANSITIONS

// @section SMOOTH_SCROLL
export function useScroll(content: boolean) {
  const blocked = useSite((x) => x.menu || !!x.picture || !x.entered)
  const current = useSite((x) => x.current)
  useEffect(() => {
    history.scrollRestoration = 'manual'
    let previous = scrollY
    const scroll = () => {
      input.v = gsap.utils.clamp(-1, 1, (scrollY - previous) / 95)
      previous = scrollY
      const progress = document.getElementById('progress')
      if (progress)
        progress.style.transform =
          'scaleX(' + scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + ')'
      if (!reduce())
        gsap.fromTo('[data-skew]', { skewY: input.v * 0.9 }, { skewY: 0, duration: 0.5, overwrite: 'auto' })
    }
    const tick = (time: number) => {
      lenis?.raf(time * 1000)
    }
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    function init() {
      lenis?.destroy()
      lenis = undefined
      if (!reduce() && features.smooth) {
        lenis = new Lenis({ duration: motion.scroll, anchors: false, allowNestedScroll: true })
        lenis.on('scroll', ScrollTrigger.update)
      }
    }
    init()
    media.addEventListener('change', init)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const pop = () => {
      const y = history.state?.y
      if (locked) land(y)
      else wipe(() => land(y))
    }
    window.addEventListener('popstate', pop)
    window.addEventListener('scroll', scroll, { passive: true })
    if (location.hash) document.fonts.ready.then(() => land())
    return () => {
      window.removeEventListener('popstate', pop)
      window.removeEventListener('scroll', scroll)
      media.removeEventListener('change', init)
      gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle(s.lock, blocked)
    if (blocked) lenis?.stop()
    else lenis?.start()
  }, [blocked])
  useEffect(() => {
    if (!content) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 32,
          duration: motion.reveal,
          ease: motion.out,
          scrollTrigger: { trigger: el, start: 'top 96%', once: true },
        })
      })
    })
    return () => mm.revert()
  }, [current, content])
}
// @end SMOOTH_SCROLL

export function useTrap(active: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!active || !root) return
    const previous = document.activeElement as HTMLElement
    const items = () =>
      [...root.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input')].filter(
        (el) => el.offsetWidth,
      )
    items()[0]?.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        close()
        return
      }
      if (e.key !== 'Tab') return
      const all = items()
      if (e.shiftKey && document.activeElement === all[0]) {
        e.preventDefault()
        all.at(-1)?.focus()
      } else if (!e.shiftKey && document.activeElement === all.at(-1)) {
        e.preventDefault()
        all[0]?.focus()
      }
    }
    root.addEventListener('keydown', key)
    return () => {
      root.removeEventListener('keydown', key)
      previous?.focus({ preventScroll: true })
    }
  }, [active])
  return ref
}

// @section NAV_MENU
export function Navigation() {
  const menu = useSite((x) => x.menu),
    current = useSite((x) => x.current)
  const close = () => set({ menu: false })
  const dialog = useTrap(menu, close)
  useEffect(() => {
    if (menu && !reduce())
      gsap.fromTo(
        dialog.current!.querySelectorAll('nav a'),
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: motion.stagger, ease: motion.out },
      )
  }, [menu])
  return (
    <>
      <header className={s.nav}>
        <a
          className={s.skip}
          href="#content"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('content')?.focus({ preventScroll: true })
          }}
        >
          Skip to content
        </a>
        <button onClick={() => navigate('home')} aria-label={profile.signature + ', home'}>
          <Signature />
        </button>
        <div className={s.links}>
          {current ? (
            <button onClick={closeCase}>← All work</button>
          ) : (
            <span className={s.available}>
              <i />
              {profile.availability}
            </span>
          )}
          <Resume short />
          <button
            aria-expanded={menu}
            className={s.menuButton}
            onClick={() => set({ menu: true, player: false })}
          >
            Menu <span />
          </button>
        </div>
        <i id="progress" />
      </header>
      {menu && (
        <div
          className={s.menu}
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          data-lenis-prevent
        >
          <button className={s.close} onClick={close} aria-label="Close menu">
            <X />
          </button>
          <nav>
            {sections
              .filter(([id]) => features.github || id !== 'github')
              .map(([id, title], i) => (
                <a
                  key={id}
                  href={'#' + id}
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(id)
                  }}
                >
                  <small>{num(i)}</small>
                  {title}
                </a>
              ))}
          </nav>
          <Socials />
        </div>
      )}
    </>
  )
}
// @end NAV_MENU
