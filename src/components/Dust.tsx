import { useMemo, useRef } from 'react'
import * as T from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { dust as d } from '../config/particles'
import { input } from '../store'

// @section PARTICLES
const vertex = `
attribute vec3 seed;
uniform vec2 view, pointer;
uniform float time, bass, scroll, speed, ratio;
uniform vec4 waves[${d.count}];
varying float alpha, depth;
vec2 curl(vec2 p){
  return vec2(sin(p.y*3.+time*.13)+.3*cos(p.y*8.-time*.17),cos(p.x*4.-time*.12)+.35*sin(p.x*7.+time*.2));
}
void main(){
  depth=seed.z;
  vec2 p=seed.xy*view+curl(seed.xy*4.)*18.*depth;
  p.y-=scroll*(.015+.05*depth)+time*(1.+depth*2.);
  p=mod(p+24.,view+48.)-24.;
  vec2 dp=p-pointer;
  p+=normalize(dp+vec2(.01)+vec2(-dp.y,dp.x)*.48)*smoothstep(0.,1.,1.-length(dp)/${d.radius.toFixed(3)})*26.;
  float heat=0.;
  for(int i=0;i<${d.count};i++){
    vec4 w=waves[i]; float age=time-w.z;
    if(w.w>0.&&age<2.2){
      vec2 v=p-w.xy;
      float r=length(v);
      float x=(r-age*${d.speed.toFixed(3)})/${d.width.toFixed(3)};
      float crest=w.w*exp(-x*x-age*1.6)/(1.+r*.001);
      p+=normalize(v+vec2(.01))*cos(x*3.)*crest*${d.power.toFixed(3)};
      heat+=crest;
    }
  }
  alpha=(.09+.38*depth)*(.68+.32*sin(time*(.6+depth)+seed.x*192.))*(1.+bass*.4)+heat;
  gl_PointSize=ratio*(depth>.986?12.:mix(${d.size[0].toFixed(3)},${d.size[1].toFixed(3)},depth))*(1.+abs(speed)*.6);
  gl_Position=vec4(p/view*vec2(2.,-2.)+vec2(-1.,1.),.99,1.);
}`
const fragment = `
uniform vec3 startColor,endColor;
uniform float speed;
varying float alpha,depth;
void main(){
 vec2 q=gl_PointCoord-.5;
 q.x*=1.+abs(speed)*2.;
 float glow=1.-smoothstep(.03,.49,length(q));
 gl_FragColor=vec4(mix(startColor,endColor,depth),glow*alpha*(depth>.986?.28:.9));
}`
export function Dust() {
  const { size, gl } = useThree()
  const count = size.width > 760 ? d.desktop : d.mobile
  const ref = useRef<T.BufferGeometry>(null)
  const seeds = useMemo(() => Float32Array.from({ length: count * 3 }, () => Math.random()), [count])
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      scroll: { value: 0 },
      speed: { value: 0 },
      bass: { value: 0 },
      ratio: { value: gl.getPixelRatio() },
      view: { value: new T.Vector2() },
      pointer: { value: new T.Vector2(-999, -999) },
      waves: { value: Array.from({ length: d.count }, () => new T.Vector4(0, 0, 0, 0)) },
      startColor: { value: new T.Color(d.start).convertLinearToSRGB() },
      endColor: { value: new T.Color(d.end).convertLinearToSRGB() },
    }),
    [gl],
  )
  const target = useMemo(() => new T.Vector2(), [])
  let slow = 0
  useFrame((_, dt) => {
    const u = uniforms
    u.view.value.set(size.width, size.height)
    u.time.value = performance.now() / 1000
    u.scroll.value = scrollY
    u.pointer.value.lerp(target.set(input.x, input.y), 0.16)
    u.speed.value = input.v
    u.bass.value = input.bass
    input.ripples.forEach((w, i) => u.waves.value[i]?.set(w.x, w.y, w.t, w.s))
    slow = Math.max(0, slow + (dt > 1 / d.fpsFloor ? 1 : -1))
    if (slow > 30 && ref.current) {
      ref.current.setDrawRange(
        0,
        Math.max(d.min, Math.floor(Math.min(count, ref.current.drawRange.count) * 0.66)),
      )
      slow = 0
    }
  })
  return (
    <points frustumCulled={false} renderOrder={-10}>
      <bufferGeometry ref={ref}>
        <bufferAttribute attach="attributes-position" args={[seeds, 3]} />
        <bufferAttribute attach="attributes-seed" args={[seeds, 3]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        depthTest={false}
        blending={T.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
      />
    </points>
  )
}
// @end PARTICLES
