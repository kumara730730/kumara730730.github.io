import { Component, lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as T from 'three'
import { features } from '../config/site'
import { dust } from '../config/particles'
import { input, set, useSite } from '../store'
import { Dust } from './Dust'
import s from '../styles/site.module.css'
const Devices = lazy(() => import('./Devices').then((x) => ({ default: x.Devices })))

// @section HERO_SCULPTURE
const metalVertex = `
 varying vec3 N,V,P;
 varying vec2 surface;
 void main(){
  surface=uv; P=position;
  N=normalize(normalMatrix*normal);
  vec4 mv=modelViewMatrix*vec4(position,1.);
  V=-mv.xyz;gl_Position=projectionMatrix*mv;
 }`
const metalFragment = `
 varying vec3 N,V,P;
 varying vec2 surface;
 uniform float time;
 float band(float a,float x,float width){return exp(-pow(abs(a-x)/width,2.));}
 float hash(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.54);}
 void main(){
  vec3 n=normalize(N);
  vec3 eye=normalize(V);
  float u=surface.x*6.28318;
  float v=surface.y*6.28318;
  float flow=v+.18*sin(5.*u+.5*sin(time*.25))+.06*sin(12.*u+2.*v);
  float ridge=sin(flow*64.)+.4*sin(flow*120.);
  float grain=hash(gl_FragCoord.xy);
  vec3 r=reflect(-eye,n);
  float q=r.y+.28*r.x+.12*sin(r.x*6.+r.z)+.016*ridge+.013*grain;
  float fres=pow(1.-max(dot(n,eye),0.),3.);
  float occlusion=clamp(length(P.xy)*.57+.14+P.z*.35,.08,1.);
  float steel=.025+.18*band(q,.62,.34)+.68*band(q,.74,.106)+.25*band(q,-.53,.086)+.53*band(q,.24,.025)+.4*fres;
  vec3 col=vec3(.91,.91,.96)*steel*occlusion*(.88+grain*.2+.075*ridge);
  float hot=clamp(-r.y*.78-r.x*.45+.15+sin(u*4.+v)*.28,0.,1.);
  col+=vec3(1.,.20,.015)*hot*hot*(.55+1.8*band(q,-.84,.087)+fres*2.);
  float seam=abs(sin(flow*3.+u*2.));
  float heat=.54+.46*sin(u*5.+v*.8+time*.35);
  float fire=(.7*exp(-seam*5.)+1.25*exp(-seam*36.))*heat;
  fire+=.24*pow(abs(sin(flow*31.)),14.)*heat+.13*pow(abs(sin(flow*58.+u)),16.);
  col+=vec3(1.,.21,.018)*fire+vec3(.55,.38,.12)*max(0.,fire-.75);
  col+=vec3(1.,.31,.04)*fres*(.6+.5*sin(u*4.));
  gl_FragColor=vec4(col,1.);
 }`
function Sculpture() {
  const ref = useRef<T.Mesh>(null)
  const shader = useMemo(() => ({ time: { value: 0 } }), [])
  const site = useSite((x) => x.current)
  useFrame(({ clock, size, viewport }, delta) => {
    const el = document.getElementById('sculpture')
    const mesh = ref.current!
    const rect = el?.getBoundingClientRect()
    mesh.visible = !!rect && rect.bottom > 0 && rect.top < size.height && !site
    if (!rect || !mesh.visible) return
    const k = viewport.width / size.width
    const time = clock.elapsedTime
    shader.time.value = time
    mesh.position.set(
      (rect.left + rect.width / 2 - size.width / 2) * k,
      (size.height / 2 - rect.top - rect.height / 2) * k,
      0,
    )
    const px = input.x > 0 ? input.x / size.width - 0.5 : 0
    const py = input.y > 0 ? input.y / size.height - 0.5 : 0
    mesh.rotation.x = T.MathUtils.damp(
      mesh.rotation.x,
      0.17 + Math.sin(0.2 * time) * 0.13 + py * 0.55,
      4,
      delta,
    )
    mesh.rotation.y = T.MathUtils.damp(
      mesh.rotation.y,
      -0.24 + 0.12 * Math.cos(time * 0.25) + px * 0.54,
      4,
      delta,
    )
    mesh.rotation.z = 0.86 + Math.sin(time * 0.12) * 0.15 + scrollY * 0.001
    mesh.scale.setScalar((rect.width * k) / 3.89)
  })
  return (
    <mesh ref={ref} frustumCulled={false}>
      <torusKnotGeometry args={[1, 0.323, 260, 64, 2, 3]} />
      <shaderMaterial uniforms={shader} vertexShader={metalVertex} fragmentShader={metalFragment} />
    </mesh>
  )
}
// @end HERO_SCULPTURE
class Safe extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    set({ ready: false })
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
function NearWork() {
  const [mounted, show] = useState(false)
  const current = useSite((x) => x.current)
  useEffect(() => {
    if (mounted || current) return
    const observe = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          show(true)
          observe.disconnect()
        }
      },
      { rootMargin: '125% 0px' },
    )
    const el = document.getElementById('work')
    if (el) observe.observe(el)
    return () => observe.disconnect()
  }, [current, mounted])
  return mounted ? (
    <Suspense>
      <Devices />
    </Suspense>
  ) : null
}
function World() {
  const gl = useThree((state) => state.gl)
  useEffect(() => {
    const lost = () => set({ ready: false })
    const ok = () => set({ ready: true })
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', ok)
    const id = requestAnimationFrame(ok)
    return () => {
      cancelAnimationFrame(id)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', ok)
      lost()
    }
  }, [gl])
  useFrame((_, dt) => {
    input.v *= Math.exp(-dt * 6)
  })
  return (
    <>
      {features.particles && <Dust />}
      {features.models && (
        <>
          <Sculpture />
          <NearWork />
        </>
      )}
    </>
  )
}
export default function Stage({ software = false }: { software?: boolean }) {
  const [paused, pause] = useState(document.hidden)
  useEffect(() => {
    const visibility = () => pause(document.hidden)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  return (
    <div className={s.canvas} aria-hidden="true">
      <Safe>
        <Canvas
          fallback={<span />}
          camera={{ position: [0, 0, 10], fov: 38 }}
          dpr={software ? 0.8 : [1, dust.dpr]}
          frameloop={paused ? 'never' : 'always'}
          gl={{ alpha: true, antialias: !software, powerPreference: 'high-performance' }}
        >
          <World />
        </Canvas>
      </Safe>
    </div>
  )
}
