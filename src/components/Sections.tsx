import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Star, GitFork, Copy, X, ZoomIn, ZoomOut, ArrowUp } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { SplitText } from 'gsap/SplitText'
import { profile } from '../data/profile'
import { skills } from '../data/skills'
import { experience } from '../data/experience'
import { certificates } from '../data/certificates'
import { features, CACHE_MS, GITHUB_USERNAME } from '../config/site'
import { getPublicProfile, type Snapshot } from '../data/github'
import fallback from '../data/github.fallback.json'
import { set, ripple } from '../store'
import { reduce, motion } from '../config/motion'
import { Ticker } from './Opening'
import { Signature, Socials, Resume, navigate, useTrap } from './Navigation'
import { Deck } from './Music'
import s from '../styles/site.module.css'
gsap.registerPlugin(Draggable, InertiaPlugin)

// @section SKILLS
export function Skills() {
  const row = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (reduce()) return
    const t = gsap.to(row.current, {
      xPercent: -50,
      repeat: -1,
      ease: 'none',
      duration: 38,
      onReverseComplete: () => {
        t.totalTime(t.duration() * 100)
      },
    })
    const st = ScrollTrigger.create({
      onUpdate: (st) => {
        t.reversed(st.direction < 0)
      },
    })
    return () => {
      st.kill()
      t.kill()
    }
  }, [])
  return (
    <section className={s.skills} id="skills" tabIndex={-1}>
      <h2 className={s.kicker}>
        <span>04</span>Skills & stack
      </h2>
      <div
        className={s.marquee}
        ref={row}
        onMouseEnter={() => gsap.getTweensOf(row.current).forEach((t) => t.pause())}
        onMouseLeave={() => gsap.getTweensOf(row.current).forEach((t) => t.resume())}
      >
        {[0, 1].map((i) => (
          <div key={i} aria-hidden={i === 1}>
            {skills.map((group) => (
              <div key={group.category}>
                <span>{group.category}</span>
                {group.items.map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
// @end SKILLS

// @section GITHUB
const colors: Record<string, string> = {
  Java: '#d49152',
  Python: '#6e9edf',
  JavaScript: '#efcb4a',
  TypeScript: '#4d91dc',
  HTML: '#f2674b',
  CSS: '#ba83ec',
  C: '#acafbb',
  GDScript: '#5595ce',
}
export function GitHub() {
  const [visible, show] = useState(false)
  const [data, update] = useState<Snapshot>(fallback)
  useEffect(() => {
    const key = 'public-profile:' + GITHUB_USERNAME
    try {
      const cached = JSON.parse(localStorage.getItem(key) || 'null')
      if (
        cached?.username === GITHUB_USERNAME &&
        Date.now() - cached.fetched < CACHE_MS &&
        Array.isArray(cached.repos)
      ) {
        update({ ...cached, calendar: fallback.calendar })
        return
      }
    } catch {}
    if (!visible) return
    getPublicProfile(GITHUB_USERNAME)
      .then((info) => {
        update({ ...info, calendar: fallback.calendar })
        try {
          localStorage.setItem(key, JSON.stringify(info))
        } catch {}
      })
      .catch(() => {})
  }, [visible])
  const languages: Record<string, number> = {}
  for (const r of data.repos) if (r.language) languages[r.language] = (languages[r.language] || 0) + 1
  const langs = Object.entries(languages).sort((a, b) => b[1] - a[1])
  const repos = data.repos
    .filter((r) => !r.fork && r.name !== 'suphala')
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count || Number(!!b.description) - Number(!!a.description),
    )
  const heat = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show(true)
          observer.disconnect()
        }
      },
      { rootMargin: '100% 0px' },
    )
    observer.observe(heat.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <section className={s.section} id="github" tabIndex={-1}>
      <div className={s.kicker}>
        <span>05</span>GitHub
      </div>
      <div className={s.sectionHead}>
        <h2 className={s.title} data-skew>
          Public <em>code.</em>
        </h2>
        <a className={s.primary} href={profile.github} target="_blank" rel="noopener noreferrer">
          View GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className={s.totals}>
        <span>{data.repos.length} public repositories</span>
        <span>{data.followers} followers</span>
        <span>{data.repos.reduce((n, r) => n + r.stargazers_count, 0)} stars</span>
      </div>
      <div className={s.repos}>
        {repos.slice(0, 3).map((r) => (
          <a key={r.name} href={r.html_url} target="_blank" rel="noopener noreferrer" data-label="Open">
            <h3>
              {r.name}
              <ArrowUpRight size={20} />
            </h3>
            {r.description && <p>{r.description}</p>}
            <div>
              <i style={{ background: colors[r.language || ''] }} />
              {r.language}
              <Star size={15} />
              {r.stargazers_count}
              <GitFork size={15} />
              {r.forks_count}
            </div>
            <small>Updated {r.updated_at.slice(0, 10)}</small>
          </a>
        ))}
      </div>
      <div className={s.history}>
        <small>
          Contributions · {data.calendar[0]?.date} — {data.calendar.at(-1)?.date}
        </small>
        <div
          ref={heat}
          className={s.heat}
          style={{ aspectRatio: Math.ceil(data.calendar.length / 7) + '/7' }}
          role="img"
          aria-label={data.calendar.filter((day) => day.level).length + ' active days in this snapshot'}
        >
          {visible &&
            data.calendar.map(({ date, level }, i) => (
              <i
                key={date}
                title={date}
                style={{
                  background: level ? 'rgba(255,107,26,' + (0.18 + 0.205 * level) + ')' : undefined,
                }}
                onPointerEnter={() => {
                  if (reduce()) return
                  for (const d of [-14, -7, -1, 0, 1, 7, 14]) {
                    const el = heat.current?.children[i + d]
                    if (el)
                      gsap.fromTo(
                        el,
                        { scale: d === 0 ? 1.7 : 1.2, filter: 'brightness(3)' },
                        { scale: 1, filter: 'brightness(1)', duration: 0.45, overwrite: true },
                      )
                  }
                }}
              />
            ))}
        </div>
        <small>Primary languages by repository</small>
        <div className={s.breakdown}>
          {langs.map(([language, n]) => (
            <i key={language} style={{ flex: n, background: colors[language] || '#939399' }} />
          ))}
        </div>
        <div className={s.legend}>
          {langs.map(([language, n]) => (
            <span key={language}>
              <i style={{ background: colors[language] }} />
              {language} {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
// @end GITHUB

// @section CERTIFICATES
export function Viewer({ src, caption }: { src: string; caption: string }) {
  const [zoom, change] = useState(false)
  const close = () => {
    if (reduce()) {
      set({ picture: null })
      return
    }
    gsap.to(ref.current, {
      opacity: 0,
      scale: 0.96,
      duration: 0.22,
      onComplete: () => set({ picture: null }),
    })
  }
  const ref = useTrap(true, close)
  return (
    <div
      className={s.modal}
      aria-label={caption}
      ref={ref}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className={s.between}>
        <span>{caption}</span>
        <button onClick={() => change(!zoom)} aria-label={zoom ? 'Zoom out' : 'Zoom in'}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button aria-label="Close viewer" onClick={close}>
          <X />
        </button>
      </div>
      <div className={s.zoom} tabIndex={0} data-zoom={zoom} onClick={() => change(!zoom)} data-label="Zoom">
        <img src={src} alt={caption} />
      </div>
    </div>
  )
}
export function Certificates() {
  const track = useRef<HTMLDivElement>(null)
  const [index, select] = useState(0)
  const go = (i: number) => {
    const el = track.current!
    const card = el.children[i] as HTMLElement
    if (!card) return
    select(i)
    const offset = card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft
    if (reduce()) el.parentElement!.scrollLeft = offset
    else gsap.to(el, { x: -offset, duration: 0.46, ease: motion.out, overwrite: true })
  }
  useLayoutEffect(() => {
    const el = track.current!
    const ctx = gsap.context(() => {
      if (reduce()) return
      const step = () =>
        el.firstElementChild!.getBoundingClientRect().width + parseFloat(getComputedStyle(el).gap)
      const snap = (x: number) => Math.max(0, Math.min(certificates.length - 1, Math.round(-x / step())))
      if (certificates.length > 1)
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
      gsap.from('[data-timeline]', {
        scaleY: 0,
        transformOrigin: 'top',
        scrollTrigger: { trigger: '[data-timeline]', start: 'top 90%', end: 'bottom 60%', scrub: true },
      })
    })
    return () => ctx.revert()
  }, [])
  return (
    <section className={s.section} id="certificates" tabIndex={-1}>
      <div className={s.kicker}>
        <span>06</span>Credentials
      </div>
      <h2 className={s.title}>
        Certificates<em>.</em>
      </h2>
      <div className={s.rail}>
        <div ref={track} data-drag={certificates.length > 1 ? true : undefined} className={s.certs}>
          {certificates.map((c, i) => (
            <article key={c.credentialId} inert={i !== index}>
              <button
                onClick={() => set({ picture: { src: c.image, caption: c.title + ' · ' + profile.name } })}
                data-label="Zoom"
                onPointerMove={(e) => {
                  if (reduce() || e.pointerType !== 'mouse') return
                  const b = e.currentTarget.getBoundingClientRect()
                  gsap.to(e.currentTarget, {
                    rotationX: ((e.clientY - b.top) / b.height - 0.5) * -10,
                    rotationY: ((e.clientX - b.left) / b.width - 0.5) * 14,
                    transformPerspective: 850,
                    overwrite: 'auto',
                    duration: 0.35,
                  })
                }}
                onPointerLeave={(e) => gsap.to(e.currentTarget, { rotationX: 0, rotationY: 0 })}
              >
                <img
                  src={c.image}
                  width="1113"
                  height="862"
                  alt={profile.name + ' · ' + c.title + ' certificate'}
                  loading="lazy"
                  draggable="false"
                />
              </button>
              <div>
                <small>
                  {c.issuer} · {c.date}
                </small>
                <h3>{c.title}</h3>
                <p>{c.subject}</p>
                <span>{c.credentialId}</span>
                <a className={s.smallLink} target="_blank" rel="noopener noreferrer" href={c.url}>
                  Verify credential <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      {certificates.length > 1 && (
        <div className={s.railButtons}>
          <button disabled={!index} onClick={() => go(index - 1)}>
            ← Previous certificate
          </button>
          <button disabled={index === certificates.length - 1} onClick={() => go(index + 1)}>
            Next certificate →
          </button>
        </div>
      )}
      <Education />
    </section>
  )
}
// @end CERTIFICATES

// @section EDUCATION
export function Education() {
  return (
    <div className={s.study}>
      <h2>Education</h2>
      <div>
        <i data-timeline />
        {experience.map((x) => (
          <div key={x.when}>
            <small>{x.when}</small>
            <h3>{x.title}</h3>
            <p>{x.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
// @end EDUCATION

// @section CONTACT_FOOTER
export function Contact() {
  const [notice, say] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      say('Email copied')
    } catch {
      say('Select the address to copy it manually.')
    }
    setTimeout(() => say(''), 2500)
  }
  return (
    <footer className={s.contact} id="contact" tabIndex={-1}>
      <div className={s.kicker}>
        <span>07</span>Contact
      </div>
      <h2 data-skew>
        Get in <em>touch.</em>
      </h2>
      <div className={s.actions}>
        <button onClick={copy} className={s.copy} data-label="Copy">
          {profile.email}
          <Copy size={20} />
        </button>
        <Resume />
      </div>
      <div role="status" className={s.toast}>
        {notice}
      </div>
      {features.music && (
        <div id="on-repeat" className={s.onRepeat}>
          <p className={s.meta}>On repeat</p>
          <Deck />
        </div>
      )}
      <button
        className={s.signoff}
        aria-label={profile.signature}
        data-label="Slash"
        onClick={(e) => {
          if (reduce()) return
          const el = e.currentTarget.firstElementChild!
          if (el.children.length) return
          ripple(e.clientX, e.clientY, 2)
          const split = SplitText.create(el as HTMLElement, { type: 'chars' })
          gsap.to(split.chars, {
            y: (i) => (i % 2 ? 18 : -18),
            rotate: (i) => (i % 2 ? 8 : -8),
            duration: 0.23,
            repeat: 1,
            yoyo: true,
            ease: motion.out,
            stagger: 0.018,
            onComplete: () => split.revert(),
          })
        }}
      >
        <Signature />
      </button>
      <Ticker />
      <div className={s.base}>
        <span>© 2026 {profile.name}</span>
        <Socials />
        <button onClick={() => navigate('home')} className={s.smallLink}>
          Back to top <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  )
}
// @end CONTACT_FOOTER
