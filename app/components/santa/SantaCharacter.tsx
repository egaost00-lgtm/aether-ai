'use client'

import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Box, ScanLine, Sparkles } from 'lucide-react'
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
  const pointer = useRef({ x: 0, y: 0 })
  const handleReady = useCallback(() => setReady(true), [])
  const handleError = useCallback(() => { setReady(false); setFailed(true) }, [])
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    try { setWebGL('WebGL2RenderingContext' in window) } catch { setWebGL(false) }
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  useEffect(() => {
    if (open) { setGreeting(false); return }
    let hide: number | undefined
    const show = () => {
      if (document.hidden) return
      setGreeting(true)
      hide = window.setTimeout(() => setGreeting(false), 4400)
    }
    const initial = window.setTimeout(show, config.modelUrl ? 3900 : 1000)
    const interval = window.setInterval(show, 49000)
    return () => { clearTimeout(initial); clearTimeout(hide); clearInterval(interval) }
  }, [open, config.modelUrl])
  const activity = cue === 'idle' && greeting ? 'wave' : cue
  function markNear(value: boolean) {
    if (!value) pointer.current = { x: 0, y: 0 }
    setNear(value)
    onNear(value)
  }
  return <div className={preview ? 'santa-stage' : 'santa-stage santa-stage-embedded'}>
    {preview && <>
      <div className="santa-stage-tag"><ScanLine size={15} aria-hidden /><span>CHARACTER PREVIEW</span></div>
      <i className="santa-corner santa-corner-tl" /><i className="santa-corner santa-corner-tr" />
      <i className="santa-corner santa-corner-bl" /><i className="santa-corner santa-corner-br" />
      <div className="santa-platform" aria-hidden="true"><i /><i /><i /></div>
    </>}
    <div className="santa-character-visual" aria-hidden="true">
      {!ready && !posterFailed && <img src={config.posterUrl} className="santa-poster" alt="" onError={() => setPosterFailed(true)} draggable={false} />}
      {!ready && posterFailed && <span className="santa-poster-placeholder"><Box size={34} /><span>Santa preview unavailable</span></span>}
      {webGL && !failed && (preview || config.modelUrl) && <div className="santa-canvas">
        <SceneBoundary onError={handleError}><Suspense fallback={null}>
          <Scene config={config} cue={activity} reduced={reduced} visible={visible} canRoam={!open && !near} pointer={pointer} onReady={handleReady} />
        </Suspense></SceneBoundary>
      </div>}
    </div>
    {visible && <SantaParticles magic={!reduced && (activity === 'wave' || activity === 'welcome' || activity === 'gift')} />}
    <button type="button" ref={launcherRef} className="santa-character-trigger" onClick={onOpen}
      aria-label="Ask Santa AI" aria-expanded={open} aria-controls={open ? panelId : undefined}
      onFocus={() => markNear(true)} onBlur={() => markNear(false)}
      onPointerEnter={event => { if (event.pointerType !== 'touch') markNear(true) }}
      onPointerLeave={() => markNear(false)}
      onPointerMove={event => {
        const box = event.currentTarget.getBoundingClientRect()
        pointer.current = { x: (event.clientX - box.left) / box.width * 2 - 1, y: (event.clientY - box.top) / box.height * 2 - 1 }
      }}>
      {!preview && !ready && <span className="santa-embedded-label">Ask Santa AI</span>}
    </button>
    {(preview || near || (!open && greeting)) && <SantaSpeechBubble near={near} preview={preview && !(greeting && !open && !near)} />}
    {preview && <div className="santa-stage-caption">
      <span className="santa-stage-icon"><Sparkles size={17} aria-hidden /></span>
      <span><strong>Santa Claus</strong><small>{ready ? 'Live 3D character' : config.modelUrl && !failed && webGL ? 'Loading 3D character' : 'Cinematic still · 3D model not loaded'}</small></span>
    </div>}
  </div>
}
