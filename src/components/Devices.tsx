import { useRef, useMemo, Suspense, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, useGLTF, useTexture } from '@react-three/drei'
import * as T from 'three'
import { projects, type Project } from '../data/projects'
import { input, set, useSite } from '../store'

// @section DEVICES
const vertex = `
 varying vec2 coords;
 uniform float bend;
 void main(){
  coords=uv;
  vec3 p=position;
  p.z+=cos(uv.x*3.14159-1.5708)*bend;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
const fragment = `
 varying vec2 coords;
 uniform sampler2D cover;
 uniform float bend, dissolve, aspect;
 void main(){
  vec2 uv=coords;
  uv.x=(uv.x-.5)*aspect+.5;
  float d=fract(sin(dot(floor(uv*170.),vec2(25.167,63.39)))*43758.545);
  float heat=(uv.y+d*.3)/1.3-dissolve;
  if(heat<0.)discard;
  vec3 c=texture2D(cover,uv).rgb;
  c.r=texture2D(cover,uv+vec2(.06*bend,0.)).r;
  c.b=texture2D(cover,uv-vec2(.06*bend,0.)).b;
  if(dissolve>.02&&heat<.045)c=vec3(1.,.18,.01);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`
function CustomModel({ file }: { file: string }) {
  const scene = useGLTF(file).scene
  const fitted = useMemo(() => {
    const model = scene.clone()
    const box = new T.Box3().setFromObject(model)
    const size = box.getSize(new T.Vector3())
    const scale = 2 / Math.max(size.x, size.y, size.z)
    model.scale.multiplyScalar(scale)
    model.position.sub(box.getCenter(new T.Vector3()).multiplyScalar(scale))
    return model
  }, [scene])
  return <primitive object={fitted} />
}
// Bake the keys into one texture rather than keeping a mesh per key.
function Keyboard() {
  const map = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = 600
    const ctx = canvas.getContext('2d')!
    const base = ctx.createLinearGradient(0, 0, 220, 600)
    base.addColorStop(0, '#161517')
    base.addColorStop(0.45, '#49484c')
    base.addColorStop(1, '#29292d')
    ctx.fillStyle = base
    ctx.fillRect(0, 0, 1200, 600)
    function pad(x: number, y: number, w: number, h: number, color: string) {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.roundRect(x, y, w, h, 6)
      ctx.fill()
    }
    pad(92, 30, 1016, 326, '#0b0b0b')
    const rows = ['1234567890-=', 'QWERTYUIOP[]', 'ASDFGHJKL;', 'ZXCVBNM,./', '']
    rows.forEach((row, i) => {
      const w = i === 4 ? 11 : row.length + 2
      const y = 40 + i * 62
      let x = 102
      for (let k = 0; k < w; k++) {
        const step = i === 4 ? (k === 4 ? 336 : 66) : k === 0 || k === w - 1 ? (996 - (w - 2) * 66) / 2 : 66
        pad(x, y, step - 4, 58, '#525056')
        pad(x, y + 2, step - 4, 56, '#19181b')
        ctx.fillStyle = '#c8c7ca'
        ctx.font = '16px monospace'
        ctx.fillText(row[k - 1] || '', x + 18, y + 25)
        x += step
      }
    })
    pad(386, 376, 428, 206, '#181719')
    pad(388, 378, 424, 202, '#3c3c41')
    const texture = new T.CanvasTexture(canvas)
    texture.colorSpace = T.SRGBColorSpace
    return texture
  }, [])
  useEffect(() => () => map.dispose(), [map])
  return (
    <group position={[0, -0.681, 0.55]} rotation={[0.094, 0, 0]}>
      <RoundedBox args={[2.15, 0.064, 1.17]} radius={0.03}>
        <meshStandardMaterial color="#535258" metalness={0.68} roughness={0.28} />
      </RoundedBox>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0325, 0]}>
        <planeGeometry args={[2.1, 1.12]} />
        <meshBasicMaterial map={map} />
      </mesh>
    </group>
  )
}
function Device({ project, index }: { project: Project; index: number }) {
  const ref = useRef<T.Group>(null)
  const texture = useTexture(project.previewImage)
  texture.colorSpace = T.SRGBColorSpace
  useEffect(() => {
    const loaded = useSite.getState().loaded
    if (!loaded.includes(index)) set({ loaded: [...loaded, index] })
  }, [index])
  const phone = project.modelType === 'phone',
    laptop = project.modelType === 'laptop'
  const width = phone ? 0.61 : 2,
    height = phone ? 1.22 : 1.25
  const shader = useMemo(
    () => ({
      cover: { value: texture },
      dissolve: { value: 0 },
      bend: { value: 0 },
      aspect: { value: phone ? 0.31 : 1 },
    }),
    [texture, phone],
  )
  const dust = useMemo(() => Float32Array.from({ length: 850 * 3 }, () => Math.random() - 0.5), [])
  const swarm = useRef<T.Points>(null)
  useFrame(({ size, viewport, clock }, dt) => {
    const el = document.getElementById('model')
    const group = ref.current!
    const r = el?.getBoundingClientRect()
    const phase = input.phase - index
    group.visible = !!r && r.top < size.height && r.bottom > 0 && Math.abs(phase) < 0.61
    if (!r || !group.visible) return
    const k = viewport.width / size.width
    const f = T.MathUtils.smoothstep(Math.abs(phase), 0.14, 0.59)
    const pointer = input.x < 0 || size.width < 800 ? 0 : input.x / size.width - 0.5
    group.position.set(
      (r.left + r.width / 2 - size.width / 2) * k,
      (size.height / 2 - r.top - r.height / 2) * k + phase * 1.3,
      -f * 1.45,
    )
    const compact = size.width < 761
    const factor = laptop ? 0.38 : 0.44
    const scale = Math.min(r.width * factor, size.height * (laptop ? 0.259 : 0.31)) * k
    group.scale.setScalar(scale * (1 - 0.12 * f))
    if (laptop) group.position.y += scale * 0.13
    group.rotation.y = T.MathUtils.damp(
      group.rotation.y,
      -0.12 + phase * (compact ? 0.58 : 2.65) + pointer * 0.36 + Math.sin(clock.elapsedTime * 0.4) * 0.064,
      10,
      dt,
    )
    group.rotation.x = 0.055 + (!compact && input.y > 0 ? (input.y / size.height - 0.5) * 0.16 : 0)
    group.rotation.z = -0.04 + phase * 0.18 + Math.sin(clock.elapsedTime * 0.6) * 0.018
    shader.bend.value = T.MathUtils.damp(shader.bend.value, Math.abs(input.v) * 0.13, 5, dt)
    shader.dissolve.value = f
    if (swarm.current) {
      swarm.current.scale.set(2 + f, 1.2 + f, 0.1 + f)
      swarm.current.rotation.z = f * 0.58
      ;(swarm.current.material as T.PointsMaterial).opacity = Math.sin(f * Math.PI) * 0.85
    }
    group.children[0].visible = f < 0.98
    group.children[0].scale.setScalar(1 - 0.98 * f * f * f)
  })
  return (
    <group ref={ref}>
      <group>
        {project.modelType === 'glb' && project.glb ? (
          <CustomModel file={project.glb} />
        ) : (
          <>
            <RoundedBox args={[width + 0.082, height + 0.11, 0.072]} radius={0.034} smoothness={3}>
              <meshStandardMaterial color="#525158" metalness={0.67} roughness={0.28} />
            </RoundedBox>
            <mesh position={[0, -0.012, 0.042]}>
              <planeGeometry args={[width, height, 40, 4]} />
              <shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={shader} />
            </mesh>
            {!laptop &&
              !phone &&
              [0, 1, 2].map((i) => (
                <mesh key={i} position={[-0.97 + i * 0.044, 0.65, 0.043]}>
                  <circleGeometry args={[0.011, 12]} />
                  <meshBasicMaterial color={i ? '#bbb' : project.accent} />
                </mesh>
              ))}
            {laptop && <Keyboard />}
          </>
        )}
      </group>
      <points ref={swarm}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.012} color="#ff7721" transparent depthWrite={false} />
      </points>
    </group>
  )
}
export function Devices() {
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[2, 4, 3]} intensity={3.5} />
      <directionalLight color="#ff8833" position={[-2, -1, 3]} intensity={3} />
      {projects.map((p, i) => (
        <Suspense key={p.slug}>
          <Device project={p} index={i} />
        </Suspense>
      ))}
    </>
  )
}
// @end DEVICES
