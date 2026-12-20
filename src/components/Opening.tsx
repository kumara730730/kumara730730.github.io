import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ArrowDown, ArrowDownRight, Volume2, VolumeX } from 'lucide-react'
import { motion, reduce } from '../config/motion'
import { features, QUOTE_INTERVAL_MS } from '../config/site'
import { quotes } from '../data/quotes'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { certificates } from '../data/certificates'
import { set, useSite } from '../store'
import { navigate, Resume, Socials, wipe, useTrap } from './Navigation'
import { audioAction } from './audio'
import s from '../styles/site.module.css'

// @section INTRO
export function Intro() {
  const leaving = useRef(false)
  const finish = (sound = false) => {
    if (leaving.current) return
    leaving.current = true
    if (sound) {
      if (useSite.getState().muted) audioAction('mute')
      audioAction('play')
    }
    try {
      sessionStorage.setItem('ember-entered', '1')
    } catch {}
    wipe(() => {
      set({ entered: true })
      document.getElementById('content')?.focus({ preventScroll: true })
    })
  }
  const root = useTrap(true, () => finish())
  useLayoutEffect(() => {
    const el = root.current!
    const ctx = gsap.context(() => {
      if (reduce()) return
      const counter = el.querySelector('output')!
      const state = { n: 0 }
      const split = SplitText.create(el.querySelector('h2')!, { type: 'chars', aria: 'auto' })
      // Start the wipe outside this GSAP context so unmounting the intro won't revert the page transition.
      gsap
        .timeline({ onComplete: () => queueMicrotask(() => finish()) })
        .to(
          state,
          {
            n: 100,
            ease: 'power2.inOut',
            duration: motion.intro,
            onUpdate: () => {
              counter.textContent = Math.floor(state.n).toString().padStart(3, '0')
            },
          },
          0,
        )
        .fromTo('[data-film]', { scaleY: 0.005 }, { scaleY: 1, duration: 1.2, ease: motion.inOut }, 0)
        .from(
          split.chars,
          { yPercent: 125, rotate: 10, duration: 1.1, stagger: 0.058, ease: motion.out },
          0.46,
        )
        .from('[data-role]', { opacity: 0, scaleX: 1.25, duration: 1.1 }, 1.2)
        .to('[data-film]', { height: '100%', duration: 0.92, ease: motion.inOut }, motion.intro - 1.05)
    }, el)
    el.querySelector('button')?.focus({ preventScroll: true })
    return () => ctx.revert()
  }, [])
  return (
    <div
      ref={root}
      onClick={() => finish()}
      className={s.intro}
      role="dialog"
      aria-label="Portfolio introduction"
      aria-modal="true"
    >
      <div data-film>
        <small>
          Portfolio <i>/</i> 2026
        </small>
        <h2>{profile.signature}</h2>
        <p data-role>{profile.role}</p>
        <output aria-live="off">000</output>
      </div>
      <div className={s.choice}>
        {features.music && (
          <button
            data-label="Play"
            onClick={(e) => {
              e.stopPropagation()
              finish(true)
            }}
          >
            <Volume2 size={16} />
            Enter with sound
          </button>
        )}
        <button onClick={() => finish()}>
          <VolumeX size={16} />
          Enter silent
        </button>
      </div>
      <small>Skip · Esc</small>
    </div>
  )
}
// @end INTRO

// @section QUOTES
export function Ticker() {
  const [n, next] = useState(0)
  const [paused, pause] = useState(false)
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      if (!document.hidden) next((x) => (x + 1) % quotes.length)
    }, QUOTE_INTERVAL_MS)
    return () => clearInterval(id)
  }, [paused])
  return (
    <button
      className={s.quote}
      onFocus={() => pause(true)}
      onBlur={() => pause(false)}
      onMouseEnter={() => pause(true)}
      onMouseLeave={() => pause(false)}
      onClick={() => next((i) => (i + 1) % quotes.length)}
      data-label="Next"
      aria-label={quotes[n].text + ' · ' + quotes[n].author + '. Next quote'}
    >
      <span key={n}>
        “{quotes[n].text}”<small>{quotes[n].author}</small>
      </span>
    </button>
  )
}
// @end QUOTES

// @section HERO
export function Hero() {
  const entered = useSite((x) => x.entered),
    ready = useSite((x) => x.ready)
  const title = useRef<HTMLHeadingElement>(null)
  const [clock, time] = useState('')
  useEffect(() => {
    const tick = () =>
      time(
        new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        }),
      )
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])
  useLayoutEffect(() => {
    if (!entered || reduce()) return
    const ctx = gsap.context(() => {
      const split = SplitText.create(title.current!.querySelectorAll('[data-word]'), {
        type: 'chars',
        aria: 'none',
      })
      gsap.from(split.chars, {
        yPercent: 112,
        autoAlpha: 0,
        duration: 0.95,
        stagger: motion.stagger,
        ease: motion.out,
      })
    })
    const drift = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && scrollY < innerHeight && !reduce())
        gsap.to(title.current, {
          x: (e.clientX / innerWidth - 0.5) * 11,
          y: (e.clientY / innerHeight - 0.5) * 9,
          overwrite: 'auto',
          duration: 0.8,
        })
    }
    window.addEventListener('pointermove', drift)
    return () => {
      ctx.revert()
      window.removeEventListener('pointermove', drift)
    }
  }, [entered])
  const [first, ...rest] = profile.signature.split(' ')
  return (
    <section className={s.hero} id="home" tabIndex={-1}>
      <div className={s.lead}>
        <div className={s.identity}>
          <div className={s.photo}>
            <img
              src={profile.photo}
              srcSet={`/assets/portrait-192.webp 192w, ${encodeURI(profile.photo)} 1536w`}
              sizes="(max-width: 760px) 51px, 59px"
              width="1536"
              height="1024"
              alt={'Portrait of ' + profile.name}
            />
          </div>
          <div>
            {profile.name}
            <span>{profile.role}</span>
          </div>
        </div>
        <h1 ref={title} aria-label={profile.name}>
          <span>
            <b data-word aria-hidden="true">
              {first}
            </b>
          </span>
          <span>
            <em data-word aria-hidden="true">
              {rest.join(' ')}
            </em>
            <i>.</i>
          </span>
        </h1>
        <p>{profile.positioning}</p>
        <div className={s.actions}>
          <button className={s.primary} onClick={() => navigate('work')} data-label="View">
            View work <ArrowDownRight size={19} />
          </button>
          <Resume />
        </div>
        <Socials />
      </div>
      <div className={s.art} id="sculpture" aria-hidden="true">
        {(!ready || !features.models) && <div className={s.poster} />}
        <div className={s.coordinates}>
          <span>BLR &nbsp; {clock} IST</span>
          <span>12°58′ N &nbsp; 77°35′ E</span>
        </div>
      </div>
      <div className={s.band}>
        <Ticker />
        <button className={s.scroll} onClick={() => navigate('about')}>
          Scroll to explore <ArrowDown size={16} />
        </button>
      </div>
    </section>
  )
}
// @end HERO

export function Count({ value }: { value: number }) {
  const node = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (reduce()) return
    const st = { n: 0 }
    const t = gsap.to(st, {
      n: value,
      duration: 1.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: node.current, start: 'top 95%', once: true },
      onUpdate() {
        if (node.current) node.current.textContent = String(Math.round(st.n))
      },
    })
    return () => {
      t.scrollTrigger?.kill()
      t.kill()
    }
  }, [value])
  return <span ref={node}>{value}</span>
}
// @section ABOUT
export function About() {
  const q = useRef<HTMLQuoteElement>(null)
  useLayoutEffect(() => {
    if (reduce()) return
    const ctx = gsap.context(() => {
      const split = SplitText.create(q.current!, { type: 'words' })
      gsap.from(split.words, {
        opacity: 0.38,
        stagger: 0.07,
        y: 8,
        scrollTrigger: { trigger: q.current, start: 'top 88%', end: 'center 42%', scrub: 0.45 },
      })
    })
    return () => ctx.revert()
  }, [])
  return (
    <section className={s.section} id="about" tabIndex={-1}>
      <div className={s.kicker}>
        <span>01</span>About me
      </div>
      <blockquote ref={q}>“{profile.quote}”</blockquote>
      <div className={s.bio}>
        <div>
          <h2>{profile.study}</h2>
          <small>{profile.availability}</small>
        </div>
        <div>
          <p>{profile.bio}</p>
          <p>{profile.focus}</p>
        </div>
      </div>
      <div className={s.counts}>
        <div>
          <Count value={projects.length} /> Featured projects
        </div>
        <div>
          <Count value={certificates.length} /> Certificate
        </div>
        <div>
          <Count value={58} /> Laps in the F1 comparison
        </div>
      </div>
    </section>
  )
}
// @end ABOUT
