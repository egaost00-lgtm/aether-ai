import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function SantaSpeechBubble({ near, preview }: { near: boolean; preview: boolean }) {
  const reduced = useReducedMotion()
  return <motion.span initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={`santa-bubble pointer-events-none absolute z-10 flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d7b574]/30 bg-[#101725]/95 px-3 py-2 text-xs font-medium text-[#f5d8a4] shadow-lg ${preview ? 'right-[5%] top-[15%]' : 'bottom-full right-0 mb-2'}`}>
    <Sparkles size={13} aria-hidden />{near || preview ? 'Ask Santa AI' : 'Ho Ho Ho! How can I help you today?'}
  </motion.span>
}
