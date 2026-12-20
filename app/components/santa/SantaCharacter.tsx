'use client'

import { face, expression } from './SantaPresence'
import { drawGait, progress } from './SantaGait'
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Box, ScanLine, Sparkles, Pause, Play } from 'lucide-react'
import type { SantaConfig, SantaCue } from './SantaAssistantConfig'
import SantaParticles from './SantaParticles'
import SantaSpeechBubble from './SantaSpeechBubble'

const Scene = lazy(() => import('./SantaScene'))


class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onError() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function SantaCharacter({ config, preview, cue, open, onOpen, onNear, launcherRef, panelId }: {
  config: SantaConfig; preview: boolean; cue: SantaCue; open: boolean; onOpen: () => void
  onNear: (near: boolean) => void; launcherRef: React.RefObject<HTMLButtonElement | null>; panelId: string
}) {
  const reduced = useReducedMotion() ?? false
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [webGL, setWebGL] = useState(false)
  const [failed, setFailed] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)
  const [near, setNear] = useState(false)
  const [greeting, setGreeting] = useState(false)
  const [desktop, setDesktop] = useState(false)
  const [paused, setPaused] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const [parked, setParked] = useState(false)
  const drag = useRef<{id:number; x:number; y:number; left:number; top:number; moved:boolean} | null>(null)
  const suppressClick = useRef(false)
  const [walkClip,setWalkClip] = useState(false)
  const travel = useRef({moving:false,direction:-1,cadence:0})
  const model = !!config.modelUrl && webGL && !failed && (preview || desktop)
  const rig = model && ready
  const auto = !preview && desktop && !reduced && !open && (!model || (ready && walkClip))
  const pointer = useRef({x:0,y:0})
  useEffect(()=>{
    setFailed(false)
    setReady(false)
    setWalkClip(false)
  },[config.modelUrl])
  useEffect(()=>{
    if(!rig || preview)return
    const aim=(event:PointerEvent)=>{
      const r=stage.current?.getBoundingClientRect()
      if(!r || event.pointerType==='touch')return
      pointer.current={x:Math.tanh((event.clientX-r.left-r.width/2)/230),y:Math.tanh((event.clientY-r.top-52)/210)}
    }
    window.addEventListener('pointermove',aim,{passive:true})
    return ()=>window.removeEventListener('pointermove',aim)
  },[rig,preview])
  const flight = useRef<{play:()=>void; pause:()=>void; cancel:()=>void} | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const blocked = near || paused || !visible || /^(speak|talking|listen|listening|thinking|think)$/.test(cue)
  const portrait = useRef<HTMLCanvasElement>(null)
  const mood = useRef({cue:String(cue),near,open,paused,visible})
  useEffect(() => {
    mood.current={cue:String(cue),near,open,paused,visible}
  },[cue,near,open,paused,visible])
  useEffect(() => {
    const layer=portrait.current
    const ctx=layer?.getContext('2d')
    const root=stage.current
    if(rig || !layer || !ctx || !root || reduced || preview || !desktop) return
    const restPose=new Image()
    restPose.src='/santa-right.webp'
    const img=new Image()
    const pose=expression()
    let frame=0,last=0,x=0,y=0,expiry=0,waveEnd=0,wasNear=false,disposed=false
    const aim=(e:PointerEvent) => {
      if(e.pointerType==='touch')return
      const box=root.getBoundingClientRect()
      x=Math.tanh((e.clientX-box.left-box.width/2)/240)
      y=Math.tanh((e.clientY-box.top-45)/220)
      expiry=performance.now()+2500
    }
    function draw(now:number) {
      if(disposed || !ctx || !layer || !root) return
      frame=requestAnimationFrame(draw)
      const m=mood.current
      if(!m.visible || now-last<39)return
      const dt=Math.min(.09,(now-last)/1000)
      last=now
      if(m.near && !wasNear && now>waveEnd+14000)waveEnd=now+1350
      wasNear=m.near
      if(canvas.current?.style.opacity==='1' && !m.near) return
      if(m.paused && !m.open)return
      const t=now/1000
      const say=/speak|talk|narrat/i.test(m.cue) || (m.open && !!window.speechSynthesis?.speaking)
      const thinking=/think|process|loading/i.test(m.cue) || !!root.closest('.santa-root')?.querySelector('.santa-typing')
      const listen=!say && !thinking && (/listen|hear/i.test(m.cue) || m.open)
      const look=m.open?-.88:m.near?x:Number(root.dataset.look)||(now<expiry?x:.55*Math.sin(t*.82))
      const nod=thinking?-.6:now<expiry?y:.24*Math.cos(t*1.3)+.14*Math.sin(t*2.3)
      face(ctx,img,pose(t,dt,look,nod,say,listen,thinking,!m.open && (now<waveEnd || /wave|gift/i.test(m.cue))),restPose)
    }
    img.onload=()=>{
      if(disposed)return
      root.dataset.portrait='ready'
      const poster=root.querySelector<HTMLElement>('.santa-poster')
      if(poster)poster.style.visibility='hidden'
      waveEnd=performance.now()+900
      frame=requestAnimationFrame(draw)
    }
    img.src='/santa-face.webp'
    window.addEventListener('pointermove',aim,{passive:true})
    return ()=>{
      disposed=true
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove',aim)
      delete root.dataset.portrait
      const poster=root.querySelector<HTMLElement>('.santa-poster')
      if(poster)poster.style.visibility=''
    }
  },[reduced,desktop,preview,rig])
  const [available,setAvailable] = useState(false)

  useEffect(() => {
    const el = stage.current
    if (!el || preview) return
    const reset = () => {
      drag.current = null
      setParked(false)
      el.style.transform = ''
    }
    if (open) reset()
    const resetParked = () => { if (parked) reset() }
    window.addEventListener('resize', resetParked)
    return () => window.removeEventListener('resize', resetParked)
  }, [preview, open, parked])

  useEffect(() => {
    const el = stage.current
    const layer = canvas.current
    const ctx = layer?.getContext('2d')
    const poster = el?.querySelector<HTMLElement>('.santa-poster')
    if (!el || !layer || !ctx || !auto || parked) return
    const motion=travel.current
    const sheet = new Image()
    const turns = new Image()
    const right = new Image()
    if (!rig) {
      turns.src='/santa-turn.webp'
      right.src='/santa-right.webp'
    }
    const readyRight=()=>right.complete && right.naturalWidth===1536
    const paintWalk=(d:number,side:number)=>{
      const useRight=side>0 && readyRight()
      layer.style.transform=side>0 && !useRight?'scaleX(-1)':'none'
      drawGait(ctx,sheet,d,useRight?right:undefined)
    }
    const hasTurns=()=>!rig && turns.complete && turns.naturalWidth===1072
    const turnPose=(index:number, side:number, time:number)=>{
      const w=layer.width,h=layer.height
      const height=h*.94
      const width=height*268/590
      const breath=index===0?Math.sin(time*.0025)*1.4:0
      layer.style.transform=side<0 || index===0 || readyRight()?'none':'scaleX(-1)'
      layer.style.opacity='1'
      if(front)front.style.opacity='0'
      if(poster)poster.style.opacity='0'
      ctx.clearRect(0,0,w,h)
      if(side>0 && index>0 && readyRight()){
        if(index===3){
          paintWalk(elapsed<.28?0:cycles,side)
          return
        }
        const sw=index===1?420:388
        const dw=height*sw/1000
        ctx.drawImage(right,index===1?60:506,19,sw,1000,(w-dw)/2,h*.978-height,dw,height)
        return
      }
      ctx.drawImage(turns,index*268,0,268,590,(w-width)/2,h*.978-height-breath,width,height+breath)
    }
    let cancelled = false, running = false, ready = false
    let frame = 0, last = 0, stride = 0, cycles = 0
    let direction = -1, wait = 1.5, elapsed = 0
    const front=portrait.current
    const idle = () => {
      delete el.dataset.look
      if(front)front.style.opacity='1'
      layer.style.opacity = '0'
      if(poster)poster.style.opacity = '1'
      motion.moving=false
      motion.cadence=0
      el.dataset.santaMotion='resting'
    }
    // Plan a short route near the launcher and leave the main copy unobstructed.
    let lift = 0
    let offset=0
    const heroWalk = () => location.pathname === '/' && window.scrollY < 40
    const plan = () => {
      if (heroWalk()) {
        offset = lift = 0
        el.style.transform = 'none'
        const steps=innerWidth>=1100 ? 1.5 : 1
        const home=el.getBoundingClientRect()
        document.querySelectorAll<HTMLElement>('button,a[href],input,[role="button"]').forEach(node=>{
          if(node.closest('.santa-root,.santa-embedded,[hidden],[inert]'))return
          const box=node.getBoundingClientRect()
          const gap=home.bottom-box.top
          if(!box.width || !box.height || box.height>88 || gap<=0 || gap>100 ||
            box.right<home.left-steps*stride || box.left>home.right)return
          const css=getComputedStyle(node)
          if(css.visibility!=='visible'||css.pointerEvents==='none'||Number(css.opacity)<.05)return
          lift=Math.max(lift,Math.min(gap+8,home.top-12))
        })
        el.style.transform='translate3d(0,'+(-lift)+'px,0)'
        return steps
      }
      el.style.transform='none'
      const r=el.getBoundingClientRect()
      const maxX=Math.min(r.left-16,innerWidth*.29)
      const maxY=Math.min(r.top-16,260)
      const blocks:DOMRect[]=[]
      document.querySelectorAll<HTMLElement>(
        'a[href],button,input,select,textarea,[role="button"],[data-santa-avoid]'
      ).forEach(n=>{
        if(n.closest('.santa-root,.santa-embedded,[inert],[hidden]'))return
        const box=n.getBoundingClientRect()
        if(!box.width||!box.height||box.top>r.bottom+8||
          box.bottom<r.top-maxY-8||box.right<r.left-maxX-8)return
        if(!n.hasAttribute('data-santa-avoid')){
          const css=getComputedStyle(n)
          if(css.visibility!=='visible'||css.pointerEvents==='none'||
            Number(css.opacity)<.05)return
          if(n.checkVisibility && !n.checkVisibility({opacityProperty:true}))return
        }
        blocks.push(box)
      })
      let best=0,score=0
      offset=lift=0
      for(let y=0;y<=maxY;y+=12){
        let start=0
        for(let x=0;x<=maxX;x+=8){
          if(blocks.some(q=>q.left<r.right-x+8&&q.right>r.left-x-8&&
            q.top<r.bottom-y+8&&q.bottom>r.top-y-8)){
            start=x+8
            continue
          }
          const steps=Math.floor(2*(x-start)/stride)/2
          const value=Math.min(steps,3)*200-start*.08-y*.2
          if(steps>=.5 && (value>score ||
            (value===score && steps>best))){
            best=steps
            score=value
            offset=start
            lift=y
          }
        }
      }
      el.style.transform='translate3d('+(-offset)+'px,'+(-lift)+'px,0)'
      return best
    }
    const measure = () => {
      lift=0
      idle()
      el.style.transform = ''
      stride = layer.clientHeight * (rig ? Math.max(.1,config.stride ?? .95) / 2.92 : .5)
      elapsed = 0
      direction = -1
      wait = 1.5
      if(stride>0) plan()
    }
    const tick = (now:number) => {
      if (!running || cancelled) return
      frame = requestAnimationFrame(tick)
      const dt = last ? Math.min(wait>0 ? 1 : .11,(now-last)/1000) : 0
      last = now
      if (!stride) {
        if(layer.clientHeight)measure()
        else el.dataset.santaMotion='waiting-for-layout'
        return
      }
      if (wait > 0) {
        wait -= dt
        if(wait<.55) el.dataset.look=String(direction)
        if (wait > 0) return
        if (direction === -1) {
          cycles = plan()
          if (cycles < .5) { delete el.dataset.look; el.dataset.santaMotion='no-clear-path'; wait = 2; return }
          if(cycles>3) cycles=3+Math.floor(Math.random()*(Math.floor(cycles)-2))
        }
        if(!rig && !hasTurns()) drawGait(ctx,sheet,0)
        layer.style.transform = direction < 0 ? 'none' : 'scaleX(-1)'
        el.dataset.santaMotion='walking'
        if(!rig)layer.style.opacity = '1'
        if(front)front.style.opacity='0'
        if(poster)poster.style.opacity = '0'
      }
      const prev=progress(Math.max(0,elapsed-.28),cycles).distance
      elapsed += Math.min(dt,.05)
      const pose = progress(Math.max(0,elapsed-.28),cycles)
      if(pose.duration+.28-elapsed<.32) delete el.dataset.look
      const position = direction < 0 ? pose.distance : cycles-pose.distance
      el.style.transform = 'translate3d(' + (-offset-position*stride) + 'px,' + (-lift) + 'px,0)'
      motion.direction=direction
      motion.moving=true
      motion.cadence=dt>0 ? Math.max(0,(pose.distance-prev)/dt) : 0
      if(hasTurns() && elapsed<.28){
        turnPose(Math.min(3,Math.floor(elapsed/.07)),direction,now)
      }else if(hasTurns() && elapsed>=pose.duration+.28){
        const n=Math.min(3,Math.floor((elapsed-pose.duration-.28)/.07))
        turnPose(3-n,direction,now)
      }else if(!rig)paintWalk(pose.distance,direction)
      if (elapsed >= pose.duration+.28+(hasTurns() ? .28 : 0)) {
        if(hasTurns()){
          motion.moving=false
          motion.cadence=0
          el.dataset.santaMotion='resting'
          idle()
        }else idle()
        direction *= -1
        elapsed = 0
        wait = heroWalk() ? (direction === 1 ? 1 : 1.8) : direction === 1 ? 1.5 + Math.random()*1.5 : 4 + Math.random()*3
      }
    }
    function pause() {
      if(el) el.dataset.santaMotion='paused'
      motion.moving=false
      motion.cadence=0
      if(front && (elapsed>0 || hasTurns()) && el?.dataset.portrait==='ready') {
        front.style.opacity='1'
        if(layer)layer.style.opacity='0'
      }
      running = false
      cancelAnimationFrame(frame)
      last = 0
    }
    function play() {
      if (!ready || running || cancelled || document.hidden) return
      if(!rig && elapsed>0 && front && layer) {
        front.style.opacity='0'
        layer.style.opacity='1'
      }
      if(el)el.dataset.santaMotion=elapsed>0?'walking':'starting'
      running = true
      frame = requestAnimationFrame(tick)
    }
    function cancel() {
      pause()
      cancelled = true
      idle()
    }
    flight.current = {pause,play,cancel}
    const activate = () => {
      if (cancelled || (!rig && (sheet.width !== 1024 || sheet.height !== 1536))) return
      ready = true
      measure()
      setAvailable(true)
      if (el.dataset.hold !== 'true' && !drag.current) play()
    }
    sheet.onerror = () => setAvailable(false)
    if(rig)activate()
    else {
      sheet.onload=activate
      sheet.src = '/santa-velvet.webp'
    }
    let width = window.innerWidth
    const resize = () => {
      if(width===window.innerWidth && stride>0)return
      width=window.innerWidth
      measure()
    }
    window.addEventListener('resize',resize)
    return () => {
      window.removeEventListener('resize',resize)
      sheet.onload = sheet.onerror = null
      cancel()
      flight.current = null
      if (!drag.current && !parked && !suppressClick.current) el.style.transform = ''
    }
  }, [auto, parked,rig,config.stride])

  useEffect(() => {
    const animation = flight.current
    if (!animation) return
    if (blocked || drag.current) animation.pause()
    else animation.play()
  }, [blocked, auto, parked])

  function finishDrag(id:number) {
    const d = drag.current
    if (!d || d.id !== id) return
    drag.current = null
    if (d.moved) suppressClick.current = true
    else if (!blocked) flight.current?.play()
  }

  const handleReady = useCallback(() => setReady(true), [])
  const handleError = useCallback(() => { setReady(false); setFailed(true) }, [])
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    const media = matchMedia('(min-width: 731px) and (prefers-reduced-motion: no-preference)')
    const sync = () => { setDesktop(media.matches) }
    sync()
    media.addEventListener('change', sync)
    setWebGL('WebGL2RenderingContext' in window)
    return () => {
      document.removeEventListener('visibilitychange', update)
      media.removeEventListener('change', sync)
    }
  }, [])
  useEffect(() => {
    if (open) { setGreeting(false); return }
    let hide: number | undefined
    const show = () => {
      if (document.hidden) return
      setGreeting(true)
      hide = window.setTimeout(() => setGreeting(false), 2000)
    }
    const initial = window.setTimeout(show, 500)
    const interval = window.setInterval(show, 49000)
    return () => { clearTimeout(initial); clearTimeout(hide); clearInterval(interval) }
  }, [open, config.modelUrl])
  const activity = cue === 'idle' && greeting ? 'wave' : cue
  const loaded = rig
  function markNear(value: boolean) {
    if (!value) pointer.current = { x: 0, y: 0 }
    setNear(value)
    onNear(value)
  }
  return <>
    {!preview && desktop && !open && <button type="button" className="santa-embedded-label"
      style={{position:'absolute',left:'auto',right:'50%',width:'clamp(125px, 13vw, 148px)',transform:'translateX(50%)',pointerEvents:'auto',bottom:0,zIndex:30,minHeight:36,padding:'6px 10px'}}
      aria-expanded={false} onClick={onOpen}>Ask Santa AI</button>}
    {auto && available && <button type="button"
      aria-label={paused || parked ? 'Resume Santa movement' : 'Pause Santa movement'}
      onClick={() => {
        if (parked && stage.current) {
          stage.current.style.transform = ''
          setParked(false)
          setPaused(false)
        } else setPaused(p => !p)
      }}
      style={{position:'absolute',top:6,right:6,zIndex:15,pointerEvents:'auto',display:'grid',placeItems:'center',
        background:'#081429d9',border:'1px solid #e8c58066',color:'#ffe3aa',borderRadius:18,width:32,height:32}}>
      {paused || parked ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
    </button>}
    <div ref={stage} data-hold={blocked} 
    onPointerEnter={e => { if (!preview && e.pointerType !== 'touch') markNear(true) }}
    onPointerLeave={e => { if (!preview && e.pointerType !== 'touch') markNear(e.currentTarget.matches(':focus-visible, :has(:focus-visible)')) }}
    className={preview ? 'santa-stage' : 'santa-stage santa-stage-embedded'}>
    {preview && <>
      <div className="santa-stage-tag"><ScanLine size={15} aria-hidden /><span>CHARACTER PREVIEW</span></div>
      <i className="santa-corner santa-corner-tl" /><i className="santa-corner santa-corner-tr" />
      <i className="santa-corner santa-corner-bl" /><i className="santa-corner santa-corner-br" />
      <div className="santa-platform" aria-hidden="true"><i /><i /><i /></div>
    </>}
    <div className="santa-character-visual" aria-hidden="true">
      {!loaded && !posterFailed && <img src={config.posterUrl} className="santa-poster" style={preview ? undefined : {animation:"none",transition:"opacity 180ms"}} alt="" onError={() => setPosterFailed(true)} draggable={false} />}
      {!rig && !preview && desktop && !reduced && <canvas ref={portrait} width={440} height={576}
        style={{position:'absolute',height:'100%',width:'auto',left:'50%',translate:'-50% 0',
          transition:'opacity 100ms ease-out',pointerEvents:'none'}} />}
      {auto && <canvas ref={canvas} width={360} height={576} style={{position:"absolute",height:"100%",width:"auto",left:"50%",translate:"-50% 0",opacity:0,transition:"opacity 100ms ease-out",pointerEvents:"none"}} />}
      {!loaded && posterFailed && <span className="santa-poster-placeholder"><Box size={34} /><span>Santa preview unavailable</span></span>}
      {model && <div className="santa-canvas" style={{opacity:ready?1:0,pointerEvents:'none'}}>
        <SceneBoundary key={config.modelUrl} onError={handleError}><Suspense fallback={null}>
          <Scene config={config} cue={activity} reduced={reduced} visible={visible} canRoam={auto && !blocked && !parked} pointer={pointer} onReady={handleReady} onWalk={setWalkClip} travel={travel} near={near} open={open} onError={handleError} />
        </Suspense></SceneBoundary>
      </div>}
    </div>
    {visible && <SantaParticles magic={!reduced && (activity === 'wave' || activity === 'welcome' || activity === 'gift')} />}
    <button type="button" ref={launcherRef} className="santa-character-trigger" onClick={e => {
        if (suppressClick.current && e.detail !== 0) {
          e.preventDefault()
          e.stopPropagation()
          return
        }
        onOpen()
      }}
      style={preview ? undefined : {touchAction:'none',userSelect:'none',WebkitUserSelect:'none',cursor:'grab'}}
      aria-label={desktop ? "Chat with Santa" : "Ask Santa AI"} aria-expanded={open} aria-controls={open ? panelId : undefined}
      onFocus={e => { if (preview || e.currentTarget.matches(':focus-visible')) markNear(true) }}
      onBlur={() => markNear(false)}
      onPointerEnter={e => { if (preview && e.pointerType !== 'touch') markNear(true) }}
      onPointerLeave={() => { if (preview) markNear(false) }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        suppressClick.current = false
        if (preview || open || !stage.current) return
        flight.current?.pause()
        const rect = stage.current.getBoundingClientRect()
        drag.current = {id:event.pointerId, x:event.clientX, y:event.clientY, left:rect.left, top:rect.top, moved:false}
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerUp={e => finishDrag(e.pointerId)}
      onPointerCancel={e => finishDrag(e.pointerId)}
      onLostPointerCapture={e => finishDrag(e.pointerId)}
      onPointerMove={event => {
        const d = drag.current
        const el = stage.current
        if (d && d.id === event.pointerId && el) {
          const dx = event.clientX - d.x, dy = event.clientY - d.y
          if (!d.moved && Math.hypot(dx,dy) < 8) return
          d.moved = true
          suppressClick.current = true
          flight.current?.cancel()
          flight.current = null
          setParked(true)
          el.style.transform = ''
          const base = el.getBoundingClientRect()
          const x = Math.max(12,Math.min(d.left + dx,document.documentElement.clientWidth - base.width - 12))
          const y = Math.max(12,Math.min(d.top + dy,window.innerHeight - base.height - 12))
          el.style.transform = 'translate3d(' + (x-base.left) + 'px,' + (y-base.top) + 'px,0)'
          return
        }
        const box = event.currentTarget.getBoundingClientRect()
        pointer.current = { x: (event.clientX - box.left) / box.width * 2 - 1, y: (event.clientY - box.top) / box.height * 2 - 1 }
      }}>
      {!preview && !desktop && <span className="santa-embedded-label">Ask Santa AI</span>}
    </button>
    {preview && <SantaSpeechBubble near={near} preview={!(greeting && !open && !near)} />}
    {preview && <div className="santa-stage-caption">
      <span className="santa-stage-icon"><Sparkles size={17} aria-hidden /></span>
      <span><strong>Santa Claus</strong><small>{ready ? 'Live 3D character' : config.modelUrl && !failed && webGL ? 'Loading 3D character' : 'Cinematic still · 3D model not loaded'}</small></span>
    </div>}
  </div></>
}
