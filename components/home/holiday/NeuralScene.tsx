import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { createTree, randomFrom, ribbonPoint, tau, viewCenter, viewHeight } from './treeGeometry'

export type Interaction = { x: number; y: number; hover: boolean; pulse: number; scroll: number }
type Props = {
  input: RefObject<Interaction>; paused: boolean; reduced: boolean; density: number
  onReady: () => void; onFail: () => void
}

const pointVertex = `
attribute float seed;
uniform float time, pulse, hover, intro, pixel, kind, reflectPass;
varying float vSeed, vEnergy, vFade, vDepth;
void main(){
  vec3 p=position;
  vSeed=seed;
  float wave=exp(-pow((p.y-(-2.6+pulse*4.45))*1.78,2.0))*step(0.0,pulse)*max(0.,1.-pulse*.42);
  float cascade=exp(-pow((p.y-(3.2-mod(time,9.)*3.))*2.,2.))*step(3.,time)*.36;
  vEnergy=wave+cascade+.34*hover;
  vFade=1.;
  if(kind<.5){
    p.xz *= 1.+(1.-intro)*(.34+seed*.5);
    p.y+=(1.-intro)*(seed-.5)*1.36;
    p.x+=sin(time*1.4+p.y*2.5+seed*7.)*(.012*hover+.026*wave);
    vFade=mix(.35,1.,intro);
  }else if(kind>1.5){
    float age=max(0.,pulse);
    p.xz*=1.+age*2.45;
    p.y+=age*(.8+seed*2.7)-age*age*.44;
    vFade=step(0.,pulse)*max(0.,1.-age*.85);
  }
  if(reflectPass>.5){
    vFade*=.44*exp(-max(0.,p.y+2.5)*.74);
    p.y=-2.5-(p.y+2.5)*.26;
    p.x+=sin(p.y*140.+time*.72)*.041+sin(p.y*85.-time*.8)*.025;
  }
  vDepth=p.z;
  float twinkle=sin(time*(1.1+seed*2.2)+seed*237.+p.y*4.);
  gl_PointSize=pixel*(kind>.5? (1.75+seed*3.5) : (1.55+pow(seed,7.)*4.5))*(.88+max(p.z,0.)*.085)*(1.+.26*twinkle+.40*vEnergy);
  if(kind>.5&&kind<1.5&&reflectPass<.5) gl_PointSize*=1.2;
  if(reflectPass>.5) gl_PointSize*=1.14;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`

const pointFragment = `
uniform float time, kind, reflectPass;
varying float vSeed, vEnergy, vFade, vDepth;
void main(){
  float d=length(gl_PointCoord-.5)*2.;
  float core=exp(-d*d*12.);
  float glow=exp(-d*d*4.)*(1.-smoothstep(.60,1.,d));
  vec3 c=mix(vec3(.11,.53,1.),vec3(.52,.94,1.),smoothstep(.20,.90,vSeed));
  c=mix(c,vec3(.87,.99,1.),smoothstep(.91,1.,vSeed));
  if(kind>.5||vSeed>.991)c=mix(vec3(1.,.59,.20),vec3(1.,.93,.67),vSeed);
  else c=mix(c,vec3(1.,.79,.39),min(.90,vEnergy*.75));
  float sparkle=.65+.35*sin(time*(1.4+vSeed*2.)+vSeed*859.);
  float a=(.76*core+.21*glow)*(.55+.45*sparkle)*(1.+vEnergy*.64);
  if(kind>.5&&kind<1.5){
    a*=.55+.45*sin(vSeed*85.-time*2.);
    if(reflectPass<.5){
      c=mix(vec3(1.,.65,.29),vec3(1.,.93,.71),vSeed);
      a*=1.2;
    }
  }
  gl_FragColor=vec4(c,a*vFade*clamp(.81+vDepth*.18,.35,1.)*(reflectPass>.5?.72:1.));
}`

const lineVertex = `
uniform float time, reflectPass, kind, intro;
varying vec3 p;
void main(){
  p=position;
  vec3 v=p;
  if(kind<.5) v.xz*=1.+(1.-intro)*.55;
  if(reflectPass>.5){
    v.y=-2.5-(p.y+2.5)*.26;
    v.x+=sin(v.y*125.+time*.72)*.052;
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`
const lineFragment = `
uniform float time, pulse, hover, kind, reflectPass, intro;
varying vec3 p;
void main(){
  float heat=exp(-pow((p.y-(-2.6+pulse*4.45))*2.,2.))*step(0.,pulse)*max(0.,1.-pulse*.45);
  float flow=.5+.5*sin(p.y*15.-time*2.5+p.x*5.);
  float a=kind>.5 ? .57+.35*flow : .09+.15*pow(flow,5.)+.19*heat+.10*hover;
  if(kind>.5) a*=p.z<-.12?.59:1.;
  if(reflectPass>.5) a*=.43*exp(-max(0.,p.y+2.5)*.81);
  vec3 c=kind>.5 ? mix(vec3(1.,.55,.18),vec3(1.,.92,.64),flow) : mix(vec3(.16,.51,1.),vec3(.55,.90,1.),flow);
  if(kind>.5&&reflectPass<.5){
    c=mix(vec3(1.,.64,.28),vec3(1.,.92,.67),flow);
    a*=1.2;
  }
  gl_FragColor=vec4(c,a*intro);
}`

function geometry(positions: Float32Array, seeds?: Float32Array) {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  if (seeds) g.setAttribute('seed', new THREE.BufferAttribute(seeds, 1))
  return g
}

function Scene({ input, reduced, density, onReady, onFail }: Props) {
  const { size, gl } = useThree()
  const zoom = Math.min(size.height / viewHeight, size.width / 7)
  const group = useRef<THREE.Group>(null)
  const clock = useRef({ time: 0, pulseId: 0, pulse: -5, frames: 0, average: 1 / 60, quality: 1 })
  const ready = useRef(false)
  const failed = useRef(false)
  const resources = useMemo(() => {
    const tree = createTree(density)
    const random = randomFrom(696)
    const dust: number[] = [], dustSeeds: number[] = [], curve: number[] = [], burst: number[] = [], burstSeeds: number[] = []
    for (let i = 0; i < 650; i++) curve.push(...ribbonPoint(i / 649))
    for (let i = 0; i < 1600; i++) {
      const t = random(), p = ribbonPoint(t, (random() - .5) * .24)
      const spread = .035 + random() ** 4 * .21
      dust.push(p[0] + (random() - .5) * spread, p[1] + (random() - .5) * spread, p[2] + (random() - .5) * spread)
      dustSeeds.push(random())
    }
    for (let i = 0; i < 475; i++) {
      const p = ribbonPoint(random() ** 1.65, random() * tau)
      burst.push(p[0], p[1], p[2])
      burstSeeds.push(random())
    }
    const points = geometry(tree.positions, tree.seeds)
    const lines = geometry(tree.edges)
    const track = geometry(new Float32Array(curve))
    const gold = geometry(new Float32Array(dust), new Float32Array(dustSeeds))
    const sparks = geometry(new Float32Array(burst), new Float32Array(burstSeeds))
    const time = { value: 0 }, pulse = { value: -5 }, hover = { value: 0 }, pixel = { value: 1 }, intro = { value: 1 }
    const make = (kind: number, reflection: boolean, pointShader: boolean) => new THREE.ShaderMaterial({
      uniforms: { time, pulse, hover, pixel, intro, kind: { value: kind }, reflectPass: { value: Number(reflection) } },
      vertexShader: pointShader ? pointVertex : lineVertex, fragmentShader: pointShader ? pointFragment : lineFragment,
      depthWrite: false, depthTest: false, transparent: true, blending: THREE.AdditiveBlending, toneMapped: false,
    })
    const materials = [make(0, false, true), make(0, true, true), make(0, false, false), make(1, false, false), make(1, true, false), make(1, false, true), make(1, true, true), make(2, false, true)]
    const meshes = [
      new THREE.Points(points, materials[1]), new THREE.Line(track, materials[4]), new THREE.Points(gold, materials[6]),
      new THREE.LineSegments(lines, materials[2]), new THREE.Points(points, materials[0]), new THREE.Line(track, materials[3]),
      new THREE.Points(gold, materials[5]), new THREE.Points(sparks, materials[7]),
    ]
    meshes.forEach((mesh, i) => { mesh.frustumCulled = false; mesh.renderOrder = i })
    return { meshes, materials, points, lines, track, gold, sparks, time, pulse, hover, pixel, intro }
  }, [density])

  useEffect(() => {
    const fail = (event?: Event) => { event?.preventDefault(); failed.current = true; onFail() }
    gl.domElement.addEventListener('webglcontextlost', fail)
    gl.debug.onShaderError = () => fail()
    return () => {
      gl.domElement.removeEventListener('webglcontextlost', fail)
      gl.debug.onShaderError = null
    }
  }, [gl, onFail])
  useEffect(() => () => {
    resources.materials.forEach(material => material.dispose())
    for (const geometry of [resources.points, resources.lines, resources.track, resources.gold, resources.sparks]) geometry.dispose()
  }, [resources])

  useFrame(({ scene, camera }, delta) => {
    if (failed.current) return
    const c = clock.current
    const interaction = input.current
    if (!reduced) c.time += Math.min(delta, .039)
    if (c.pulseId !== interaction.pulse) {
      c.pulseId = interaction.pulse
      c.pulse = c.time
    }
    if (!reduced && c.time > 4) {
      c.average += (Math.min(delta, .09) - c.average) * .024
      if (++c.frames % 85 === 0 && c.average > .026 && c.quality > .42) {
        c.quality *= .79
        resources.points.setDrawRange(0, Math.floor(density * c.quality))
        resources.gold.setDrawRange(0, Math.floor(1600 * c.quality))
      }
    }
    resources.time.value = reduced ? 5 : c.time
    resources.pulse.value = reduced ? -5 : c.time - c.pulse
    resources.hover.value += ((interaction.hover ? 1 : 0) - resources.hover.value) * .07
    resources.intro.value = reduced ? 1 : .77 + .23 * THREE.MathUtils.smoothstep(c.time, 0, 1.25)
    resources.pixel.value = Math.max(.70, Math.min(1.45, zoom / 93 * gl.getPixelRatio()))
    if (group.current && !reduced) {
      group.current.rotation.y += (interaction.x * .22 - group.current.rotation.y) * .045
      group.current.position.x += (interaction.x * .095 - group.current.position.x) * .045
      group.current.position.y += ((-interaction.y * .045 - interaction.scroll * .21) - group.current.position.y) * .045
    }
    try {
      gl.render(scene, camera)
      if (!ready.current && !failed.current && !gl.getContext().isContextLost()) { ready.current = true; onReady() }
    } catch {
      failed.current = true
      onFail()
    }
  }, 1)

  return <>
    <OrthographicCamera makeDefault position={[0, viewCenter, 18]} zoom={zoom} near={.1} far={40}/>
    <group ref={group} dispose={null}>{resources.meshes.map((mesh, i) => <primitive key={i} object={mesh}/>)}</group>
  </>
}

export default function NeuralScene(props: Props) {
  return (
    <Canvas frameloop={props.paused ? 'never' : props.reduced ? 'demand' : 'always'} dpr={[1, props.density < 8000 ? 1.15 : 1.5]}
      gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }} style={{ position: 'absolute', inset: 0 }}
      fallback={null}>
      <Scene {...props}/>
    </Canvas>
  )
}
