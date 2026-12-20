'use client'

import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, ContactShadows, useGLTF } from '@react-three/drei'
import { Box3, MathUtils, Mesh, Quaternion, Vector3, Euler, type Group } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { SantaAnimationController } from './SantaAnimationController'
import type { SantaConfig, SantaCue } from './SantaAssistantConfig'

export type Tracking = MutableRefObject<{x:number; y:number}>
export type Travel = {direction:number; cadence:number; moving:boolean}
type SceneProps = {
  config:SantaConfig; cue:SantaCue; reduced:boolean; visible:boolean
  canRoam:boolean; pointer:Tracking; onReady:()=>void
  travel?:MutableRefObject<Travel>; onWalk?:(available:boolean)=>void
  onError?:()=>void; open?:boolean; near?:boolean
}

function Rig({config,cue,reduced,canRoam,pointer,onReady,onWalk,travel,open,near}:SceneProps) {
  const gltf = useGLTF(config.modelUrl!)
  const scene = useMemo(()=>clone(gltf.scene),[gltf.scene])
  const bounds = useMemo(()=>{
    scene.updateWorldMatrix(true,true)
    const box = new Box3().setFromObject(scene,true)
    const h = box.max.y-box.min.y
    if (!(h>0) || !Number.isFinite(h)) throw new Error('Invalid Santa model bounds')
    return {center:box.getCenter(new Vector3()),bottom:box.min.y,scale:2.35/h}
  },[scene])
  const controller = useMemo(()=>new SantaAnimationController(scene,gltf.animations,config.clips),[scene,gltf.animations,config.clips])
  const root = useRef<Group>(null)
  const time = useRef(0)
  const announced = useRef(false)
  const motion = useRef({x:0,y:0,mouth:0})
  const joints = useMemo(()=>{
    const named = (key:string) => scene.getObjectByName(key)
    const head = named(config.rig?.head || 'head') || named('Head') || named('mixamorigHead')
    const eyes = (config.rig?.eyes ?? ['eye_L','eye_R']).map(named)
    return [head,...eyes,named('jaw')||named('Jaw')].map((node,i,all)=>({
      node,jaw:i===all.length-1,strength:i===0?1:.47,offset:new Quaternion(),angles:new Euler()
    }))
  },[scene,config.rig])
  const morphs = useMemo(()=>{
    const list:{mesh:Mesh;index:number;kind:'blink'|'jaw'|'smile'}[]=[]
    scene.traverse(obj=>{
      if(!(obj instanceof Mesh)||!obj.morphTargetDictionary)return
      for(const kind of ['blink','jaw','smile'] as const){
        const key=config.rig?.[kind] ?? {blink:'blink',jaw:'jawOpen',smile:'smile'}[kind]
        const index=obj.morphTargetDictionary[key]
        if(index!==undefined)list.push({mesh:obj,index,kind})
      }
    })
    return list
  },[scene,config.rig])
  const jawShape=morphs.some(m=>m.kind==='jaw')
  const walk=controller.duration('walk')
  useEffect(()=>{onWalk?.(walk>0)},[onWalk,walk])
  useEffect(()=>()=>controller.dispose(),[controller])
  useFrame((_,dt)=>{
    const group=root.current
    if(!group)return
    if(!announced.current){announced.current=true;onReady()}
    const d=Math.min(.07,dt)
    time.current+=d
    const t=time.current
    const m=motion.current
    const path=travel?.current
    const moving=!!(walk>0 && canRoam && !reduced && path?.moving)
    const talking=cue==='speak'||(open && window.speechSynthesis?.speaking)
    const listening=/listen/i.test(cue)
    const thinking=/think/i.test(cue)
    // Undo the previous additive pose before the animation mixer writes its pose.
    for (const j of joints) if(j.node) {
      j.node.quaternion.multiply(j.offset.invert())
      j.offset.identity()
    }
    controller.play(reduced?'idle':moving?'walk':cue==='walk'?'idle':cue)
    if(moving && path)controller.walkRate(Math.max(.01,path.cadence*walk))
    controller.mixer.update(reduced?0:d)
    const yaw=(config.facing??0)+(moving && path ? path.direction*1.38:open?-.18:0)
    group.rotation.y=reduced?config.facing??0:MathUtils.damp(group.rotation.y,yaw,10,d)
    if(reduced)return
    const x=open?-.8:near?pointer.current.x:pointer.current.x*.8+.13*Math.sin(t*.84)
    const y=thinking?-.52:listening?.32:pointer.current.y
    m.x=MathUtils.damp(m.x,moving?0:x,7,d)
    m.y=MathUtils.damp(m.y,moving?0:y,7,d)
    m.mouth=MathUtils.damp(m.mouth,talking?Math.max(0,.34+.24*Math.sin(t*26)+.19*Math.sin(t*15)):0,23,d)
    for(const j of joints){
      if(!j.node)continue
      if(j.jaw)j.angles.set(jawShape?0:m.mouth*.29,0,0)
      else j.angles.set(m.y*.13*j.strength,m.x*.24*j.strength,listening?.045*j.strength:0)
      j.node.quaternion.multiply(j.offset.setFromEuler(j.angles))
    }
    const phase=(t+Math.sin(t*.87)*.52)%4.7
    for(const {mesh,index,kind} of morphs){
      const a=mesh.morphTargetInfluences
      if(!a)continue
      const value=kind==='blink'?Math.max(0,1-Math.abs(phase-2.2)/.135):kind==='jaw'?m.mouth:near||cue==='welcome'||cue==='wave'?.48:.08
      a[index]=MathUtils.damp(a[index],value,30,d)
    }
  })
  return <group ref={root}><group scale={bounds.scale}>
    <group position={[-bounds.center.x,-bounds.bottom,-bounds.center.z]}>
      <primitive object={scene} dispose={null}/>
    </group>
  </group></group>
}

function Contents(props:SceneProps){
  const gl=useThree(s=>s.gl)
  const invalidate=useThree(s=>s.invalidate)
  useEffect(()=>{
    if(props.visible)invalidate()
    const lost=(e:Event)=>{e.preventDefault();props.onError?.()}
    gl.domElement.addEventListener('webglcontextlost',lost)
    return ()=>gl.domElement.removeEventListener('webglcontextlost',lost)
  },[gl,invalidate,props.visible,props.onError])
  return <>
    <hemisphereLight args={['#fff7ef','#b5c6e8',1.5]}/>
    <directionalLight color="#ffe1be" intensity={2.15} position={[-3,5,4]}/>
    <directionalLight color="#9fcbff" intensity={2.5} position={[3,3,-4]}/>
    <Suspense fallback={null}>
      <Rig {...props}/>
      <ContactShadows frames={props.reduced?1:Infinity} resolution={128} opacity={.43} scale={5} blur={2.6} far={2.4} color="#020510"/>
    </Suspense>
    <AdaptiveDpr/>
  </>
}

export default function SantaScene(props:SceneProps){
  if(!props.config.modelUrl)return null
  return <Canvas aria-hidden gl={{alpha:true,antialias:true,powerPreference:'default'}}
    dpr={[1,1.5]} frameloop={!props.visible?'never':props.reduced?'demand':'always'}
    camera={{position:[0,1.22,5.65],fov:29,near:.1,far:30}}>
    <Contents {...props}/>
  </Canvas>
}
