'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useEffect, useRef, type FormEvent, type RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, AudioLines, Bot, Globe2, Layers3, MessageCircle, Mic, Minus, Smartphone, Sparkles, Tag, Volume2, VolumeX, X } from 'lucide-react'
import { quickActions, type ChatMessage } from './SantaAssistantConfig'

const icons = [Globe2, Smartphone, Bot, Layers3, Tag, MessageCircle, Sparkles]
const clock = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
function Avatar({ url, small }: { url: string; small?: boolean }) {
  return <span aria-hidden="true" className={`santa-avatar ${small ? 'santa-avatar-small' : ''}`}><Sparkles size={small ? 13 : 19} /><img src={url} alt="" onError={event => { event.currentTarget.hidden = true }} /></span>
}

export default function SantaChatPanel(p: {
  id: string; input: RefObject<HTMLInputElement | null>; avatar: string; messages: ChatMessage[]; draft: string
  busy: boolean; voice: boolean; listening: boolean; mock: boolean; error: string
  onDraft: (text: string) => void; onSend: (text: string) => void; onMinimize: () => void
  onClose: () => void; onVoice: () => void; onMic: () => void
}) {
  const end = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (p.messages.length > 1 || p.busy || p.error) {
      const scroller = end.current?.parentElement
      if (scroller) scroller.scrollTo({ top: scroller.scrollHeight, behavior: reduced ? 'instant' : 'smooth' })
    }
  }, [p.messages, p.busy, p.error, reduced])
  function submit(event: FormEvent) { event.preventDefault(); p.onSend(p.draft) }
  return <motion.section id={p.id} aria-labelledby={`${p.id}-title`} className="santa-chat"
    initial={reduced ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
    <header className="santa-chat-head">
      <div className="santa-header-avatar"><Avatar url={p.avatar} /><i aria-hidden="true" /></div>
      <div className="min-w-0 flex-1"><h1 id={`${p.id}-title`}>Santa AI</h1><p>Powered by Aether AI Solutions</p></div>
      <div className="flex shrink-0 items-center">
        <button type="button" className="santa-icon-button" aria-label="Minimize chat" onClick={p.onMinimize}><Minus size={18} /></button>
        <button type="button" className="santa-icon-button" aria-label="Close chat" onClick={p.onClose}><X size={18} /></button>
      </div>
    </header>
    <div className="santa-chat-scroll" role="log" aria-label="Conversation" aria-relevant="additions">
      <div className="santa-day"><i /> <span>Today</span> <i /></div>
      {p.messages.map((msg, i) => <motion.div key={i} initial={i > 0 && !reduced ? { opacity: 0, y: 5 } : false} animate={{ opacity: 1, y: 0 }} className={`santa-message ${msg.role === 'user' ? 'santa-message-user' : ''}`}>
        {msg.role === 'assistant' && <Avatar small url={p.avatar} />}
        <div className="min-w-0 flex-1">
  <span className="sr-only">
    {msg.role === 'assistant' ? 'Santa AI: ' : 'You: '}
  </span>

  {msg.role === 'assistant' ? (
    <div className="santa-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          img: () => null,
        }}
      >
        {msg.text.replace(/<br\s*\/?>/gi, '\n')}
      </ReactMarkdown>
    </div>
  ) : (
    <p>{msg.text}</p>
  )}

  <time dateTime={new Date(msg.at).toISOString()}>
    {clock.format(msg.at)}
  </time>
</div>
      </motion.div>)}
      {p.messages.length === 1 && <section aria-label="Quick actions" className="santa-quick">
        <div className="santa-quick-title"><Sparkles size={14} aria-hidden /> <span>QUICK START</span></div>
        <div className="santa-quick-grid">{quickActions.map(({ text }, i) => {
          const Icon = icons[i]
          return <button type="button" key={text} onClick={() => p.onSend(text)}><Icon size={15} aria-hidden /><span>{text}</span></button>
        })}</div>
      </section>}
      {p.busy && <div className="santa-typing" role="status"><span className="sr-only">Santa is typing</span><i /><i /><i /></div>}
      {p.error && <p role="status" className="santa-chat-error">{p.error}</p>}
      <div ref={end} />
    </div>
    <footer className="santa-composer">
      <form onSubmit={submit} className="santa-input-frame">
        <input ref={p.input} aria-label="Message Santa AI" placeholder={p.listening ? 'Listening…' : 'Message Santa AI…'} value={p.draft} maxLength={2000} onChange={event => p.onDraft(event.target.value)} />
        <button type="button" className="santa-icon-button" aria-label={p.listening ? 'Stop listening' : 'Use microphone'} aria-pressed={p.listening} onClick={p.onMic}>{p.listening ? <AudioLines size={18} /> : <Mic size={17} />}</button>
        <button className="santa-send" aria-label="Send message" disabled={p.busy} type="submit"><ArrowUp size={19} strokeWidth={2.4} /></button>
      </form>
      <div className="santa-chat-meta">
        <span><i /> {p.mock ? 'Online · Demo responses' : 'Online'}</span>
        <button type="button" aria-pressed={p.voice} onClick={p.onVoice}>{p.voice ? <Volume2 size={15} /> : <VolumeX size={15} />} {p.voice ? 'Sound on' : 'Sound off'}</button>
      </div>
    </footer>
  </motion.section>
}
