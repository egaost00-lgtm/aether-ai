'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

type Props = {
  near: boolean
  paused: boolean
  open: boolean
  cue: string
  onReady: () => void
  onError: () => void
}

function disposeModel(root: THREE.Object3D) {
  root.traverse(node => {
    if (!(node instanceof THREE.Mesh)) return
    node.geometry.dispose()
    if (node instanceof THREE.SkinnedMesh) node.skeleton.dispose()
    const materials: THREE.Material[] = Array.isArray(node.material) ? node.material : [node.material]
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) value.dispose()
      }
      material.dispose()
    }
  })
}

export default function SantaWalker(props: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const state = useRef(props)
  useEffect(() => { state.current = props }, [props])

  useEffect(() => {
    const el = canvas.current
    const stage = el?.closest<HTMLElement>('.santa-stage-embedded')
    if (!el || !stage) return
    let stopped = false
    let frame = 0
    let renderer: THREE.WebGLRenderer
    let model: THREE.Group | undefined
    let mixer: THREE.AnimationMixer | undefined
    let observer: ResizeObserver | undefined
    const home = stage.style.translate
    const reset = () => { stage.style.translate = home }
    const fail = () => {
      if (stopped) return
      cancelAnimationFrame(frame)
      reset()
      state.current.onError()
    }
    try {
      renderer = new THREE.WebGLRenderer({canvas: el, alpha: true, antialias: true})
    } catch {
      fail()
      return
    }
    el.addEventListener('webglcontextlost', fail)
    const desktop = window.matchMedia('(min-width: 731px)')
    new GLTFLoader().load('/aether-walking-santa.glb', gltf => {
      if (stopped) { disposeModel(gltf.scene); return }
      try {
        const body = gltf.scene
        model = body
        const world = new THREE.Scene()
        const pivot = new THREE.Group()
        world.add(pivot)
        pivot.add(body)
        body.updateMatrixWorld(true)
        const bounds = new THREE.Box3().setFromObject(body, true)
        const height = bounds.max.y - bounds.min.y
        if (!(height > 0 && Number.isFinite(height))) throw new Error('Invalid Santa bounds')
        body.position.y -= bounds.min.y
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 30)
        camera.position.set(0, height * .5, 6)
        const key = new THREE.DirectionalLight(0xffedd8, 2.1)
        key.position.set(-3, 5, 4)
        const rim = new THREE.DirectionalLight(0xbddcff, 1.8)
        rim.position.set(2, 3, -3)
        world.add(key, rim, new THREE.HemisphereLight(0xffffff, 0xc7ccff, 1.65))
        const animator = new THREE.AnimationMixer(body)
        mixer = animator
        const actions = new Map(gltf.animations.map(clip => [clip.name, animator.clipAction(clip)] as const))
        let playing: THREE.AnimationAction | undefined
        function play(name: string) {
          const next = actions.get(name)
          if (!next || next === playing) return
          playing?.fadeOut(.18)
          next.reset().fadeIn(playing ? .18 : .01).play()
          playing = next
        }
        if (!actions.has('idle') || !actions.has('walk')) throw new Error('Missing clips')
        play('idle')
        let x = 0, limit = 0, speed = 0, direction = -1, wait = 5
        let walking = false, last = 0, announced = false, look = false
        const resize = () => {
          const w = el.clientWidth, h = el.clientHeight
          if (!w || !h) return
          reset()
          const rect = stage.getBoundingClientRect()
          limit = Math.max(0, rect.left - 16)
          x = Math.max(-limit, x)
          stage.style.translate = x + 'px 0'
          const half = height * .55
          camera.top = half
          camera.bottom = -half
          camera.right = half * w / h
          camera.left = -camera.right
          camera.updateProjectionMatrix()
          renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
          renderer.setSize(w, h, false)
          speed = h * .51
        }
        resize()
        observer = new ResizeObserver(resize)
        observer.observe(el)
        observer.observe(document.documentElement)
        const tick = (now: number) => {
          if (stopped) return
          frame = requestAnimationFrame(tick)
          if (document.hidden || now - last < 32) return
          const dt = Math.min(.06, (now - last) / 1000)
          last = now
          const {near, open, cue} = state.current
          if (open || state.current.paused || !desktop.matches) {
            x = 0
            direction = -1
            walking = false
            wait = 5
            reset()
          }
          if (!el.clientWidth) return
          const free = !state.current.paused && desktop.matches && !near && !open && cue === 'idle' && limit > 80
          if (free && !walking) {
            wait -= dt
            if (wait <= 0) walking = true
          }
          const target = free && walking ? direction * 1.45 : 0
          pivot.rotation.y = THREE.MathUtils.damp(pivot.rotation.y, target, 9, dt)
          const moving = free && walking && Math.abs(target - pivot.rotation.y) < .18
          if (moving) {
            x = THREE.MathUtils.clamp(x + direction * speed * dt, -limit, 0)
            stage.style.translate = x + 'px 0'
            if (x === -limit || x === 0) {
              walking = false
              direction *= -1
              wait = 6 + Math.random() * 4
              look = true
            }
          }
          if (wait < 4) look = false
          const wave = !open && (cue === 'wave' || cue === 'welcome' || cue === 'gift')
          play(moving ? 'walk' : wave ? 'wave' : (free && look) ? 'look_around' : 'idle')
          animator.update(dt)
          try { renderer.render(world, camera) } catch { fail(); return }
          if (!announced) { announced = true; state.current.onReady() }
        }
        frame = requestAnimationFrame(tick)
      } catch { fail() }
    }, undefined, fail)
    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      observer?.disconnect()
      el.removeEventListener('webglcontextlost', fail)
      mixer?.stopAllAction()
      if (model) disposeModel(model)
      renderer.dispose()
      reset()
    }
  }, [])
  return <canvas ref={canvas} aria-hidden="true" style={{width:'100%', height:'100%', display:'block', pointerEvents:'none'}} />
}
