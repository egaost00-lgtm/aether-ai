'use client'

import { useEffect, useRef } from 'react'
import { mountClock, phase } from './clock'
import './countdown.css'

function celebrate() {
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  layer.style.cssText = 'position:fixed;inset:0;z-index:2147483600;pointer-events:none;overflow:hidden;display:grid;place-items:center;background:radial-gradient(ellipse at center,#020d23ef,#00102a99);'
  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'
  const card = document.createElement('div')
  card.style.cssText = 'position:relative;text-align:center;color:#ffdda0;font:600 clamp(10px,1vw,14px) system-ui;letter-spacing:.24em;text-transform:uppercase;text-shadow:0 2px 12px #020913'
  card.innerHTML = `<div>✦ &nbsp; 25 December 2026 &nbsp; ✦</div>
    <div style="margin:18px 0 22px;font:italic clamp(36px,10vw,124px)/1.1 Georgia,serif;letter-spacing:-.045em;text-transform:none;color:#fff1c8;text-shadow:0 0 32px #ffac4359,0 3px 18px #000">Merry Christmas</div>
    <div style="color:#e2f5ff">Aether AI Solutions</div>`
  layer.append(canvas, card)
  document.body.append(layer)
  const ctx = canvas.getContext('2d')
  let frame = 0
  const start = performance.now()
  const bursts = [
    [0, .16, .23], [.32, .82, .24], [.75, .58, .12],
    [1.1, .23, .73], [1.5, .79, .71], [2, .36, .18],
    [2.42, .9, .33], [2.8, .11, .31], [3.18, .62, .77],
    [3.45, .7, .17], [3.55, .29, .23]
  ]
  const sparks = Array.from({length: 84}, (_, i) => {
    const angle = i * 2.399963
    const speed = .35 + .65 * Math.sqrt(Math.random())
    return { x: Math.cos(angle)*speed, y: Math.sin(angle)*speed,
      life: .85 + Math.random()*.59, color: ['#fff9db','#ffd780','#ffaf45'][i%3] }
  })
  function paint(now: number) {
    const t = (now-start)/1000
    if (t >= 5) { layer.remove(); return }
    const w = layer.clientWidth, h = layer.clientHeight
    const scale = Math.min(1.5, window.devicePixelRatio || 1)
    layer.style.opacity = String(Math.max(0, Math.min(1,t*5,(5-t)*1.65)))
    const intro = 1 - Math.pow(1-Math.min(1,t/1.1),3)
    card.style.opacity = String(intro)
    card.style.transform = 'translateY('+ (1-intro)*26 +'px) scale('+(.93+.07*intro)+')'
    if (ctx) {
      if (canvas.width !== Math.round(w*scale) || canvas.height !== Math.round(h*scale)) {
        canvas.width = Math.round(w*scale)
        canvas.height = Math.round(h*scale)
      }
      ctx.setTransform(scale,0,0,scale,0,0)
      ctx.clearRect(0,0,w,h)
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      const radius = Math.min(w,h)*.24
      for (const [delay,x,y] of bursts) {
        const age = t-delay
        if (age < 0 || age > 1.45) continue
        const r = radius*(1-Math.exp(-3*age))
        const trail = radius*(1-Math.exp(-3*Math.max(0,age-.055)))
        for (const s of sparks) {
          if (age >= s.life) continue
          ctx.globalAlpha = Math.pow(1-age/s.life,.75)
          ctx.strokeStyle = s.color
          ctx.lineWidth = 1.8
          ctx.beginPath()
          ctx.moveTo(w*x+s.x*trail,h*y+s.y*trail+radius*.32*Math.max(0,age-.055)**2)
          ctx.lineTo(w*x+s.x*r,h*y+s.y*r+radius*.32*age**2)
          ctx.stroke()
        }
      }
    }
    frame = requestAnimationFrame(paint)
  }
  frame = requestAnimationFrame(paint)
  return () => { cancelAnimationFrame(frame); layer.remove() }
}

export default function Countdown() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = host.current
    if (!root) return
    const unmount = mountClock(root)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop: (() => void) | undefined
    let played = false
    function sync() {
      const christmas = phase(Date.now()).title === 'Merry Christmas'
      if (!christmas || motion.matches || document.hidden) {
        stop?.()
        stop = undefined
        return
      }
      if (!played && window.scrollY < window.innerHeight && root?.querySelector('.ac-party')) {
        played = true
        stop = celebrate()
      }
    }
    const observer = new MutationObserver(sync)
    observer.observe(root, {childList:true})
    document.addEventListener('visibilitychange',sync)
    motion.addEventListener('change',sync)
    sync()
    return () => {
      observer.disconnect()
      motion.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
      stop?.()
      unmount()
    }
  }, [])
  return <div className="ac-host" ref={host} />
}
