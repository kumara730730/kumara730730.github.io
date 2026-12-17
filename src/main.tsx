import { createRoot } from 'react-dom/client'
import { lazy, Suspense, useEffect, useState } from 'react'
import 'lenis/dist/lenis.css'
import './styles/tokens.css'
import s from './styles/site.module.css'
import { Navigation, useScroll, closeCase } from './components/Navigation'
import { Sword } from './components/Sword'
import { Intro, Hero, About } from './components/Opening'
import { Selected, ProjectIndex, CaseStudy } from './components/Work'
import { Skills, GitHub, Certificates, Contact, Viewer } from './components/Sections'
import { Music } from './components/Music'
import { useSite } from './store'
import { features } from './config/site'
import { motion, reduce } from './config/motion'
const Stage = lazy(() => import('./components/Stage'))
type Renderer = 'gpu' | 'software' | 'none'
function rendererType(): Renderer {
  // WebGL2 can be exposed by the browser even when the driver blocks contexts.
  try {
    const test = document.createElement('canvas').getContext('webgl2')
    if (!test) return 'none'
    const info = test.getExtension('WEBGL_debug_renderer_info')
    const name = info ? test.getParameter(info.UNMASKED_RENDERER_WEBGL) : ''
    test?.getExtension('WEBGL_lose_context')?.loseContext()
    return /swiftshader|llvmpipe|software rasterizer|warp renderer/i.test(name) ? 'software' : 'gpu'
  } catch {
    return 'none'
  }
}
function Scene() {
  const [enabled, enable] = useState(() => !reduce())
  const [renderer, mount] = useState<Renderer>('none')
  const entered = useSite((x) => x.entered)
  useEffect(() => {
    if (!enabled || renderer !== 'none' || !(features.models || features.particles)) return
    // Avoid continuously redrawing a full screen on the CPU before the visitor interacts.
    const controller = new AbortController()
    let active = false
    let available: Renderer = 'none'
    const activate = () => {
      active = true
      if (available !== 'none') mount(available)
    }
    for (const event of ['pointermove', 'pointerdown', 'keydown', 'scroll']) {
      window.addEventListener(event, activate, { passive: true, once: true, signal: controller.signal })
    }
    const id = window.setTimeout(
      () => {
        available = rendererType()
        if (available === 'gpu' || active || location.hash) mount(available)
      },
      entered ? motion.sceneDelay : motion.intro * 680,
    )
    return () => {
      clearTimeout(id)
      controller.abort()
    }
  }, [enabled, renderer, entered])
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => enable(!reduce())
    mq.addEventListener('change', change)
    return () => mq.removeEventListener('change', change)
  }, [])
  return renderer !== 'none' && enabled ? (
    <Suspense>
      <Stage software={renderer === 'software'} />
    </Suspense>
  ) : null
}

function Portfolio() {
  const entered = useSite((x) => x.entered),
    current = useSite((x) => x.current)
  const picture = useSite((x) => x.picture),
    menu = useSite((x) => x.menu)
  // Stage the document during the opening credits, keeping the first interaction light.
  const [staged, stage] = useState(false)
  const content = entered || staged
  useEffect(() => {
    if (entered) return
    const id = setTimeout(() => stage(true), motion.sceneDelay)
    return () => clearTimeout(id)
  }, [entered])
  useScroll(content)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && current && !menu && !picture && !useSite.getState().player) closeCase()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [current, picture, menu])
  return (
    <>
      <Scene />
      <div inert={!entered || !!picture || menu} className={s.body}>
        <main id="content" tabIndex={-1}>
          {content &&
            (current ? (
              <CaseStudy key={current.slug} project={current} />
            ) : (
              <>
                <Hero />
                <About />
                <Selected />
                <ProjectIndex />
                <Skills />
                {features.github && <GitHub />}
                <Certificates />
                <Contact />
              </>
            ))}
        </main>
      </div>
      {entered && <Navigation />}
      {features.music && <Music />}
      {!entered && <Intro />}
      {picture && <Viewer {...picture} />}
      <div id="wipe" className={s.wipe} />
      {/* // @section GRAIN */}
      <div aria-hidden="true" className={s.grain} />
      {/* // @end GRAIN */}
      <Sword />
    </>
  )
}
document.documentElement.style.setProperty('--snap', motion.snap)
createRoot(document.getElementById('root')!).render(<Portfolio />)
