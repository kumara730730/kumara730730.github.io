import { useLayoutEffect, useState, useRef, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ArrowUpRight, ArrowRight, Expand } from 'lucide-react'
import { set, useSite, input } from '../store'
import { projects, type Project, type Image } from '../data/projects'
import { motion, reduce } from '../config/motion'
import { features } from '../config/site'
import { navigate, num, closeCase } from './Navigation'
import laps from '../data/laps.json'
import s from '../styles/site.module.css'

function Tags({ project: p }: { project: Project }) {
  return (
    <div className={s.tags}>
      {p.stack.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  )
}
function Links({ project: p }: { project: Project }) {
  return (
    <div className={s.projectLinks}>
      {Object.entries(p.links).map(([label, url]) => (
        <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={s.smallLink}>
          {label === 'github' ? 'GitHub' : label === 'demo' ? 'Guided demo' : 'Open live app'}
          <ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  )
}
// @section SELECTED_WORK
export function Selected() {
  const active = useSite((x) => x.active)
  const ready = useSite((x) => x.ready && x.loaded.includes(active))
  const root = useRef<HTMLElement>(null)
  const [simple, simplify] = useState(reduce)
  const p = projects[active]
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: reduce)', () => {
      simplify(true)
    })
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      simplify(false)
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (t) => {
          input.phase = gsap.utils.clamp(0, projects.length - 1, t.progress * projects.length - 0.5)
          const idx = Math.min(projects.length - 1, Math.floor(t.progress * projects.length))
          if (useSite.getState().active !== idx) set({ active: idx })
        },
      })
    })
    return () => mm.revert()
  }, [])
  const pick = (i: number) => {
    if (simple) {
      set({ active: i })
      input.phase = i
      return
    }
    const el = root.current!
    const top =
      el.getBoundingClientRect().top +
      scrollY +
      ((el.offsetHeight - innerHeight) * (i + 0.5)) / projects.length
    window.scrollTo({ top, behavior: 'smooth' })
  }
  return (
    <section
      className={s.showcase}
      id="work"
      tabIndex={-1}
      ref={root}
      style={{ height: simple ? 'auto' : projects.length * motion.chapterVh + 100 + 'svh' }}
    >
      <div className={s.pinned}>
        <div className={s.sectionHead}>
          <div className={s.kicker}>
            <span>02</span>Selected work
          </div>
          <div className={s.tabs}>
            {projects.map((q, i) => (
              <button
                key={q.slug}
                onClick={() => pick(i)}
                aria-pressed={active === i}
                aria-label={num(i) + ' · Show ' + q.title}
              >
                {num(i)}
              </button>
            ))}
          </div>
        </div>
        <div className={s.spread}>
          <div className={s.outline} aria-hidden="true">
            {num(active)}
          </div>
          <button
            className={s.device}
            id="model"
            data-label="View case study"
            aria-label={'View ' + p.title + ' case study'}
            onClick={(e) => navigate('work/' + p.slug, e.currentTarget)}
          >
            {(!ready || simple || !features.models) && <img width="1280" height="800" loading="lazy" src={p.previewImage} alt="" />}
          </button>
          <div key={p.slug} className={s.info} aria-live="polite">
            <span className={s.meta}>
              {p.role} &nbsp; / &nbsp; {p.year}
            </span>
            <h2>{p.title}</h2>
            <p>{p.tagline}</p>
            <Tags project={p} />
            <button
              className={s.primary}
              data-label="View"
              onClick={() => navigate('work/' + p.slug, document.getElementById('model')!)}
            >
              View case study <ArrowRight size={17} />
            </button>
            <Links project={p} />
          </div>
        </div>
        <div className={s.paging}>
          <span>
            {num(active)} / {num(projects.length - 1)}
          </span>
          <button onClick={() => navigate('projects')}>Project index ↓</button>
        </div>
      </div>
    </section>
  )
}
// @end SELECTED_WORK

// @section PROJECT_INDEX
export function ProjectIndex() {
  const [open, expand] = useState(-1)
  const list = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (reduce()) return
    const ctx = gsap.context(
      () =>
        gsap.from('[data-line]', {
          scaleX: 0,
          stagger: 0.12,
          ease: motion.out,
          duration: 1.15,
          scrollTrigger: { trigger: list.current, start: 'top 92%' },
        }),
      list,
    )
    return () => ctx.revert()
  }, [])
  return (
    <section className={s.section} id="projects" tabIndex={-1}>
      <div className={s.kicker}>
        <span>03</span>Project index
      </div>
      <div className={s.rows} ref={list}>
        {projects.map((p, i) => (
          <div key={p.slug} className={s.row} data-open={i === open}>
            <i data-line />
            <button
              data-label="View"
              data-project={p.slug}
              aria-expanded={
                matchMedia('(pointer:coarse),(max-width:760px)').matches ? i === open : undefined
              }
              onPointerMove={(e) => {
                if (reduce() || e.pointerType !== 'mouse') return
                const target = e.currentTarget,
                  box = target.getBoundingClientRect()
                const preview = target.querySelector('[data-preview]')
                const x = Math.max(
                  -box.width * 0.26,
                  Math.min(box.width * 0.26, e.clientX - box.left - box.width * 0.58),
                )
                gsap.to(preview, {
                  x,
                  y: (e.clientY - box.top - box.height * 0.5) * 0.56,
                  rotate: Math.min(9, Math.max(-9, e.movementX * 0.4)) - 4,
                  skewX: gsap.utils.clamp(-8, 8, e.movementX * 0.2),
                  duration: motion.preview,
                  overwrite: true,
                })
              }}
              onClick={(e) => {
                if (matchMedia('(pointer:coarse),(max-width:760px)').matches) expand(open === i ? -1 : i)
                else navigate('work/' + p.slug, e.currentTarget)
              }}
            >
              <small>{num(i)}</small>
              <h3>{p.title}</h3>
              <div>
                <p>{p.tagline}</p>
                <Tags project={p} />
              </div>
              <time>{p.year}</time>
              <ArrowUpRight />
              <div className={s.pop} data-preview>
                {p.previewVideo ? (
                  <video autoPlay muted loop playsInline src={p.previewVideo} />
                ) : (
                  <img width="1280" height="800" loading="lazy" src={p.previewImage} alt={p.title + ' home page'} />
                )}
              </div>
            </button>
            {i === open && (
              <button
                className={s.primary}
                onClick={(e) => navigate('work/' + p.slug, e.currentTarget.parentElement!)}
              >
                View case study <ArrowRight />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
// @end PROJECT_INDEX

// @section CASE_STUDY
export function Inspect({ src, caption }: Image) {
  return (
    <button className={s.inspect} data-label="Zoom" onClick={() => set({ picture: { src, caption } })}>
      <img width="1280" height="800" loading="lazy" src={src} alt={caption} />
      <Expand size={18} />
    </button>
  )
}
function Gallery({ images }: { images: Image[] }) {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
      const track = root.current!.querySelector('div>div[data-track]') as HTMLElement
      gsap.to(track, {
        x: () => -(track.scrollWidth - innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [])
  return (
    <div ref={root} className={s.gallery} style={{ '--slides': images.length } as CSSProperties}>
      <div>
        <div
          data-track
          onFocus={(event) => {
            if (reduce() || innerWidth < 761 || !event.target.matches(':focus-visible')) return
            const index = Array.from(event.currentTarget.children).indexOf(event.target.closest('figure')!)
            const box = root.current!
            if (index >= 0 && images.length > 1)
              window.scrollTo(
                0,
                box.getBoundingClientRect().top +
                  scrollY +
                  (index * (box.offsetHeight - innerHeight)) / (images.length - 1),
              )
          }}
        >
          {images.map((img) => (
            <figure key={img.src}>
              <Inspect {...img} />
              <figcaption>{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}
function FeatureList({ entries }: { entries: { title: string; body: string; src: string }[] }) {
  const [at, swap] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(
      () =>
        gsap.utils.toArray<HTMLElement>('[data-feature]').forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 53%',
            end: 'bottom 53%',
            onEnter: () => swap(i),
            onEnterBack: () => swap(i),
          })
        }),
      box,
    )
    return () => ctx.revert()
  }, [])
  return (
    <div className={s.feature} ref={box}>
      <div className={s.sticky}>
        <Inspect key={at} src={entries[at].src} caption={entries[at].title} />
      </div>
      <div>
        {entries.map((f, i) => (
          <div data-feature key={i}>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <Inspect src={f.src} caption={f.title} />
          </div>
        ))}
      </div>
    </div>
  )
}

function LapComparison() {
  const [lap, pick] = useState(54),
    [full, all] = useState(false),
    [active, toggle] = useState([true, true])
  const from = full ? 1 : 23
  const x = (i: number) => 48 + ((i - from) * 640) / (58 - from)
  const y = (v: number) => 210 - ((v - (full ? 88 : 89)) * 180) / (full ? 24 : 2.8)
  return (
    <div className={s.chart}>
      <h3>Abu Dhabi Grand Prix · 2022</h3>
      <div className={s.filters}>
        {['Verstappen', 'Leclerc'].map((name, i) => (
          <button
            key={name}
            aria-pressed={active[i]}
            onClick={() => toggle(active.map((on, j) => (j === i ? !on : on || active[i])))}
          >
            {name}
          </button>
        ))}
        <select
          aria-label="Race segment"
          value={from}
          onChange={(e) => {
            all(+e.target.value === 1)
            pick(Math.max(lap, +e.target.value))
          }}
        >
          <option value="23">Final 36 laps</option>
          <option value="1">Full race</option>
        </select>
      </div>
      <svg viewBox="0 0 710 248" role="img" aria-label="Recorded lap times in seconds by race lap">
        {(full ? [88, 94, 100, 106, 112] : [89, 89.7, 90.4, 91.1, 91.8]).map((t) => (
          <g key={t}>
            <text x="0" y={y(t) + 5}>
              {t}
            </text>
            <path d={'M48 ' + y(t) + 'H688'} stroke="#ffffff2b" />
          </g>
        ))}
        {[from, ...(full ? [10, 20, 30, 40, 50] : [30, 37, 44, 51]), 58].map((t) => (
          <text key={t} x={x(t) - 9} y="237">
            {t}
          </text>
        ))}
        <path d={'M' + x(lap) + ' 15V217'} stroke="#ffffff77" />
        {laps.map((row, i) => (
          <g key={i} opacity={active[i] ? 1 : 0} stroke={i ? '#ff594d' : '#6497ff'}>
            <polyline
              fill="none"
              strokeWidth="2.5"
              points={row
                .slice(from - 1)
                .map((v, j) => x(j + from) + ',' + y(v))
                .join(' ')}
            />
            <circle cx={x(lap)} cy={y(row[lap - 1])} r="5" fill="#fff" />
          </g>
        ))}
      </svg>
      <input
        aria-label="Inspect race lap"
        type="range"
        value={lap}
        min={from}
        max={58}
        onChange={(e) => pick(+e.target.value)}
      />
      <output>
        Lap {lap}{' '}
        {laps.map(
          (r, i) =>
            active[i] && (
              <span key={i}>
                {i ? 'LEC' : 'VER'} {r[lap - 1].toFixed(3)} s
              </span>
            ),
        )}
      </output>
      <p>
        Both drivers had stopped by lap 23. Isolating the final 36 laps makes smaller changes in pace easier
        to see.
      </p>
      <small>Saved F1 Specialist report · Jolpica timing data</small>
    </div>
  )
}

export function CaseStudy({ project: p }: { project: Project }) {
  const root = useRef<HTMLElement>(null)
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const el = root.current!
        gsap.from('[data-cover]', {
          scale: 0.78,
          scrollTrigger: {
            trigger: el.querySelector('[data-cover]'),
            start: 'top 60%',
            end: 'top 10%',
            scrub: true,
          },
        })
        el.querySelectorAll('[data-split]').forEach((text) => {
          SplitText.create(text as HTMLElement, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                stagger: 0.12,
                duration: 0.9,
                ease: motion.out,
                scrollTrigger: { trigger: text, start: 'top 91%' },
              }),
          })
        })
        const flow = el.querySelector('[data-flow]')
        if (flow)
          gsap
            .timeline({ scrollTrigger: { trigger: flow, start: 'top 84%', end: 'bottom 55%', scrub: 0.4 } })
            .from(flow.querySelector('path'), { strokeDashoffset: 1, duration: 1 }, 0)
            .from(flow.querySelectorAll('li'), { opacity: 0.4, y: 15, stagger: 0.25, duration: 0.23 }, 0)
        gsap.from('[data-value]', {
          innerText: 0,
          snap: { innerText: 1 },
          duration: 1,
          scrollTrigger: { trigger: '[data-value]', start: 'top 90%' },
        })
      },
      root,
    )
    return () => mm.revert()
  }, [])
  return (
    <article
      id="case"
      className={s.case}
      tabIndex={-1}
      ref={root}
      style={{ '--accent': p.accent } as CSSProperties}
    >
      <div className={s.caseHeader}>
        <button className={s.meta} onClick={closeCase}>
          ← Project index
        </button>
        <h1 data-skew>{p.title}</h1>
        <p>{p.tagline}</p>
        <Links project={p} />
      </div>
      <img className={s.cover} fetchPriority="high" data-cover src={p.cover} alt={p.title + ' cover'} />
      <div className={s.chapter}>
        <aside>
          <small>Overview / {p.year}</small>
          <h2>{p.role}</h2>
          {p.team && <p>{p.team}</p>}
          <Tags project={p} />
          <Links project={p} />
        </aside>
        <div>
          {p.chapters.map(
            (c) =>
              (c.type === 'problem' || c.type === 'solution') && (
                <section key={c.type}>
                  <small>{c.type}</small>
                  <h3 data-split>{c.title}</h3>
                  <p>{c.body}</p>
                </section>
              ),
          )}
        </div>
      </div>
      {p.chapters.map((c, i) => {
        switch (c.type) {
          case 'architecture':
            return (
              <div key={i} className={s.flow} data-flow>
                <small>System flow</small>
                <svg viewBox="0 0 1000 45" preserveAspectRatio="none">
                  <path d="M0 22H1000" pathLength="1" stroke="currentColor" strokeDasharray="1" />
                </svg>
                <ol>
                  {c.nodes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ol>
              </div>
            )
          case 'screens':
            return <Gallery key={i} images={c.images} />
          case 'features':
            return <FeatureList key={i} entries={c.entries} />
          case 'metrics':
            return (
              <div className={s.metrics} key={i}>
                {p.slug === 'f1-specialist' && <LapComparison />}
                <small>In numbers</small>
                <div className={s.counts}>
                  {c.items.map(([count, label]) => (
                    <div key={label}>
                      <span data-value>{count}</span>
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            )
        }
      })}
      <button
        className={s.next}
        onClick={(e) => navigate('work/' + next.slug, e.currentTarget)}
        data-label="Next"
      >
        <small>Next project ↗</small>
        {next.title}
        <img data-preview loading="lazy" src={next.cover} alt="" />
      </button>
    </article>
  )
}
// @end CASE_STUDY
