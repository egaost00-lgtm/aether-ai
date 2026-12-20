'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { AudioLines, ChevronUp, Gift, Sparkles } from 'lucide-react'
import SantaCharacter from './SantaCharacter'
import SantaChatPanel from './SantaChatPanel'
import { defaults, mockAdapter, welcome, type ChatMessage, type SantaConfig, type SantaCue } from './SantaAssistantConfig'
import { playSantaBell, speakAsSanta, startSantaMic } from './SantaVoiceController'
import './santa-assistant.css'

export default function SantaAssistant({ config, preview = false }: { config?: Partial<SantaConfig>; preview?: boolean }) {
  const settings: SantaConfig = {
    ...defaults,
    ...config,
    modelUrl: config?.modelUrl ?? defaults.modelUrl,
  }
  const id = useId()
  const [view, setView] = useState<'open' | 'minimized' | 'closed'>(preview ? 'open' : 'closed')
  const [messages, setMessages] = useState<ChatMessage[]>(() => [{ role: 'assistant', text: welcome, at: Date.now() }])
  const [draft, setDraft] = useState('')
  const [voice, setVoice] = useState(false)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [busy, setBusy] = useState(false)
  const [near, setNear] = useState(false)
  const [gesture, setGesture] = useState<SantaCue>('idle')
  const [error, setError] = useState('')
  const request = useRef<AbortController | null>(null)
  const mic = useRef<(() => void) | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const restore = useRef<HTMLButtonElement>(null)
  const focusNext = useRef(false)
  const sound = useRef(false)
  const gestureTimer = useRef<number | undefined>(undefined)
  const open = view === 'open'
  const cue = listening ? 'listen' : busy ? 'think' : speaking ? 'speak' : gesture !== 'idle' ? gesture : near ? 'wave' : 'idle'

  useEffect(() => () => {
    request.current?.abort()
    mic.current?.()
    window.clearTimeout(gestureTimer.current)
    if (sound.current) window.speechSynthesis?.cancel()
  }, [])
  useEffect(() => {
    if (!focusNext.current) return
    focusNext.current = false
    if (view === 'open') input.current?.focus({ preventScroll: true })
    else if (view === 'minimized') restore.current?.focus({ preventScroll: true })
    else launcher.current?.focus({ preventScroll: true })
  }, [view])

  function reactWith(next: SantaCue) {
    setGesture(next)
    window.clearTimeout(gestureTimer.current)
    gestureTimer.current = window.setTimeout(() => setGesture('idle'), 2100)
  }
  function showChat() {
    reactWith('welcome')
    if (sound.current) playSantaBell()
    if (open) input.current?.focus({ preventScroll: true })
    else { focusNext.current = true; setView('open') }
  }
  function hideChat(next: 'minimized' | 'closed') {
    mic.current?.()
    mic.current = null
    setListening(false)
    if (sound.current) window.speechSynthesis?.cancel()
    setSpeaking(false)
    focusNext.current = true
    setView(next)
  }
  async function send(value: string) {
    const text = value.trim()
    if (!text || request.current) return
    mic.current?.()
    mic.current = null
    setListening(false)
    if (sound.current) window.speechSynthesis?.cancel()
    setSpeaking(false)
    const next: ChatMessage[] = [...messages, { role: 'user', text, at: Date.now() }]
    const controller = new AbortController()
    request.current = controller
    setMessages(next)
    setDraft('')
    setError('')
    setBusy(true)
    try {
      const reply = await (settings.adapter ?? mockAdapter)(next, controller.signal)
      if (controller.signal.aborted) return
      setMessages([...next, { role: 'assistant', text: reply, at: Date.now() }])
      if (sound.current && document.getElementById(id)) {
        setSpeaking(true)
        speakAsSanta(reply, settings.voiceName, () => setSpeaking(false))
      }
      if (/\bgift\b/i.test(text)) reactWith('gift')
    } catch {
      if (!controller.signal.aborted) setError('Santa couldn’t reply. Copy your message or try sending it again.')
    } finally {
      request.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }
  function toggleVoice() {
    sound.current = !sound.current
    setVoice(sound.current)
    if (sound.current) playSantaBell()
    else { window.speechSynthesis?.cancel(); setSpeaking(false) }
  }
  function toggleMic() {
    if (mic.current) { mic.current(); mic.current = null; setListening(false); return }
    setError('')
    if (sound.current) window.speechSynthesis?.cancel()
    setSpeaking(false)
    try {
      mic.current = startSantaMic(text => {
        setDraft(previous => `${previous ? `${previous} ` : ''}${text}`.slice(0, 2000))
        input.current?.focus({ preventScroll: true })
      }, () => { mic.current = null; setListening(false) }, setError)
      setListening(true)
    } catch (err) { setError(err instanceof Error ? err.message : 'Voice input is unavailable.') }
  }

  return <div className={`santa-root ${preview ? 'santa-preview' : 'santa-embedded'}`} onKeyDown={event => {
    if (event.key === 'Escape' && view !== 'closed') { event.stopPropagation(); hideChat('closed') }
  }}>
    {preview && <header className="santa-preview-header">
      <div className="santa-brand">
        <span className="santa-brand-mark" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 32 32" fill="none"><path d="M5 25 16 6l11 19M10 25l6-10 6 10M10 20h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 3v4m-2-2h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg></span>
        <div><strong>AETHER</strong><span>AI SOLUTIONS</span></div>
      </div>
      <div className="santa-preview-pill"><i /> INTERACTIVE PREVIEW</div>
    </header>}
    <main className={preview ? 'santa-workspace' : 'santa-dock'} aria-label="Santa AI assistant" role={preview ? undefined : 'complementary'}>
      <SantaCharacter key={`${settings.modelUrl ?? ''}|${settings.posterUrl}`} config={settings} preview={preview}
        cue={cue} open={open} onOpen={showChat} onNear={setNear} launcherRef={launcher} panelId={id} />
      <div className="santa-chat-slot">
        <AnimatePresence>
          {open && <SantaChatPanel key="panel" id={id} input={input} avatar={settings.avatarUrl} messages={messages} draft={draft}
            busy={busy} voice={voice} listening={listening} mock={!settings.adapter} error={error} onDraft={setDraft}
            onSend={send} onMinimize={() => hideChat('minimized')} onClose={() => hideChat('closed')} onVoice={toggleVoice} onMic={toggleMic} />}
        </AnimatePresence>
        {view === 'minimized' && <button ref={restore} type="button" className="santa-restore" onClick={showChat}><Sparkles size={17} /> Santa AI <ChevronUp size={18} /></button>}
      </div>
    </main>
    {preview && <footer className="santa-preview-footer"><span><Gift size={15} /> AETHER AI <b>/</b> HOLIDAY EDITION</span><span><AudioLines size={15} /> Voice optional <b>·</b> {settings.adapter ? 'Connected' : 'Mock chat'}</span></footer>}
  </div>
}
