'use client'

import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, ContactShadows, Environment, useGLTF } from '@react-three/drei'
import { Box3, MathUtils, Mesh, Vector3, type Group, type Object3D } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { SantaAnimationController } from './SantaAnimationController'
import type { SantaConfig, SantaCue } from './SantaAssistantConfig'

export type Tracking = MutableRefObject<{ x: number; y: number }>
type SceneProps = {
  config: SantaConfig; cue: SantaCue; reduced: boolean; visible: boolean
  canRoam: boolean; pointer: Tracking; onReady: () => void
}

function StudioDust({ reduced }: { reduced: boolean }) {
  const dust = useRef<Group>(null)
  const dots = useMemo(() => Float32Array.from({ length: 105 }, (_, i) => Math.sin((i + 1) * 12.9898) * (i % 3 === 0 ? 2.6 : 1.5) + (i % 3 === 1 ? 1.2 : 0)), [])
  useFrame((_, dt) => { if (dust.current && !reduced) dust.current.rotation.y += Math.min(dt, 0.05) * 0.09 })
  return <group ref={dust}>
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[dots, 3]} /></bufferGeometry>
      <pointsMaterial color="#e8c580" size={0.013} transparent opacity={0.38} depthWrite={false} />
    </points>
  </group>
}

function Rig({ config, cue, reduced, canRoam, pointer, onReady }: SceneProps) {
  const gltf = useGLTF(config.modelUrl!)
  const scene = useMemo(() => clone(gltf.scene), [gltf.scene])
  const bounds = useMemo(() => {
    scene.updateWorldMatrix(true, true)
    const box = new Box3().setFromObject(scene)
    if (box.isEmpty()) throw new Error('Empty Santa model')
    return { center: box.getCenter(new Vector3()), bottom: box.min.y, scale: 2.35 / Math.max(box.getSize(new Vector3()).y, 0.01) }
  }, [scene])
  const controller = useMemo(() => new SantaAnimationController(scene, gltf.animations, config.clips), [scene, gltf.animations, config.clips])
  const group = useRef<Group>(null)
  const elapsed = useRef(0)
  const velocity = useRef(0)
  const travelDir = useRef(-1)
  const walking = controller.duration('walk') > 0
  const joints = useMemo(() => {
    const get = (name?: string) => name ? scene.getObjectByName(name) : undefined
    return [get(config.rig?.head), ...(config.rig?.eyes ?? []).map(get)].map((joint, i) => ({
      joint, rest: joint?.rotation.clone(), strength: i ? 0.46 : 1,
    }))
  }, [scene, config.rig])
  const morphs = useMemo(() => {
    const found: { mesh: Mesh; index: number; kind: 'blink' | 'jaw' | 'smile' }[] = []
    scene.traverse((obj: Object3D) => {
      if (!(obj instanceof Mesh) || !obj.morphTargetDictionary) return
      for (const kind of ['blink', 'jaw', 'smile'] as const) {
        const name = config.rig?.[kind] ?? ({ blink: 'blink', jaw: 'jawOpen', smile: 'smile' }[kind])
        const index = obj.morphTargetDictionary[name]
        if (index !== undefined) found.push({ mesh: obj, index, kind })
      }
    })
    return found
  }, [scene, config.rig])
  useEffect(() => { onReady() }, [onReady])
  useEffect(() => () => controller.dispose(), [controller])
  useEffect(() => { if (group.current) group.current.position.x = walking && canRoam && !reduced ? 1.6 : 0 }, [walking, reduced])
  useFrame((_, dt) => {
    if (!group.current) return
    const delta = Math.min(dt, 0.05)
    elapsed.current += delta
    const t = elapsed.current
    const x = group.current.position.x
    const pacing = t > 20 && (t - 20) % 22 < 3.5
    const wantsWalk = walking && canRoam && !reduced && (cue === 'idle' || cue === 'walk') && (t < 4 && x > 0.12 || pacing)
    if (x < -0.85) travelDir.current = 1
    if (x > 0.75 && t > 4) travelDir.current = -1
    const v = MathUtils.damp(velocity.current, wantsWalk ? travelDir.current : 0, wantsWalk ? 5 : 9, delta)
    velocity.current = v
    const moving = Math.abs(v) > 0.09
    controller.play(reduced ? 'idle' : moving ? 'walk' : cue === 'walk' ? 'idle' : cue)
    if (moving && !reduced) {
      const strideSpeed = (config.stride ?? 0.95) / controller.duration('walk')
      group.current.position.x = MathUtils.clamp(x + v * strideSpeed * delta, -1.08, 1.65)
      controller.walkRate(Math.abs(v))
    }
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, (config.facing ?? 0) + (moving ? Math.sign(v) * 1.17 : 0), 5, delta)
    controller.mixer.update(reduced ? 0 : delta)
    if (!reduced) {
      for (const { joint, rest, strength } of joints) {
        if (!joint || !rest) continue
        joint.rotation.y = MathUtils.damp(joint.rotation.y, rest.y + pointer.current.x * 0.22 * strength, 5, delta)
        joint.rotation.x = MathUtils.damp(joint.rotation.x, rest.x + pointer.current.y * 0.13 * strength, 5, delta)
      }
      for (const { mesh, index, kind } of morphs) {
        if (!mesh.morphTargetInfluences) continue
        const phase = (t + Math.sin(t * 0.67) * 0.6) % 5.4
        const value = kind === 'blink' ? Math.max(0, 1 - Math.abs(phase - 2.2) / 0.115)
          : kind === 'jaw' ? (cue === 'speak' ? Math.abs(Math.sin(t * 17) * Math.sin(t * 9)) * 0.58 : 0)
          : (cue === 'wave' || cue === 'welcome' ? 0.5 : 0)
        mesh.morphTargetInfluences[index] = MathUtils.damp(mesh.morphTargetInfluences[index], value, 20, delta)
      }
    }
  })
  return <group ref={group}><group scale={bounds.scale}>
    <primitive object={scene} position={[-bounds.center.x, -bounds.bottom, -bounds.center.z]} dispose={null} />
  </group></group>
}

function SceneContents(props: SceneProps) {
  const context = useThree(state => state.gl)
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => {
    if (props.visible) invalidate()
    const lost = (event: Event) => { event.preventDefault() }
    context.domElement.addEventListener('webglcontextlost', lost)
    return () => context.domElement.removeEventListener('webglcontextlost', lost)
  }, [context, invalidate, props.visible])
  return <>
    <StudioDust reduced={props.reduced} />
    {props.config.modelUrl && <>
      <ambientLight intensity={0.45} />
      <directionalLight color="#ffe0af" intensity={2.5} position={[-3, 6, 4]} />
      <directionalLight color="#83b8ff" intensity={2} position={[3, 3, -3]} />
      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.63} />
        <Rig {...props} />
        <ContactShadows frames={props.reduced ? 1 : Infinity} resolution={128} opacity={0.46} scale={6} blur={2.8} far={2.5} color="#020510" />
      </Suspense>
    </>}
    <AdaptiveDpr pixelated />
  </>
}

export default function SantaScene(props: SceneProps) {
  return <Canvas aria-hidden gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    dpr={[1, 1.5]} frameloop={!props.visible ? 'never' : props.reduced ? 'demand' : 'always'}
    camera={{ position: [0, 1.44, 5.65], fov: 30, near: 0.1, far: 30 }}>
    <SceneContents {...props} />
  </Canvas>
}
