export type SantaCue = 'idle' | 'walk' | 'wave' | 'welcome' | 'listen' | 'think' | 'speak' | 'gift'
export type ChatMessage = { role: 'assistant' | 'user'; text: string; at: number }
export type SantaConfig = {
  modelUrl?: string
  posterUrl: string
  avatarUrl: string
  adapter?: (messages: readonly ChatMessage[], signal: AbortSignal) => Promise<string>
  clips?: Partial<Record<SantaCue, string>>
  rig?: { head?: string; eyes?: string[]; blink?: string; jaw?: string; smile?: string }
  stride?: number
  facing?: number
  voiceName?: string
}

export const defaults: SantaConfig = {
  // modelUrl: '/aether-walking-santa.glb',
  posterUrl: '/santa-preview.webp',
  avatarUrl: '/santa-avatar.webp',
  stride: 0.95,

  clips: {
    idle: 'idle',
    walk: 'walk',
    wave: 'wave',
    welcome: 'wave',
    listen: 'look_around',
    think: 'look_around',
  },

  rig: {
    head: 'head',
    eyes: ['eye_L', 'eye_R'],
    jaw: 'jaw',
  },
}

export const welcome = "Ho Ho Ho! Welcome to Aether AI Solutions.\nI'm Santa, your AI technology assistant.\nWhat would you like to build today?"
export const quickActions = [
  { text: 'Build a Website', response: 'Let’s make your website wish list. Is this a new site or a redesign, and what should visitors be able to do?' },
  { text: 'Develop a Mobile App', response: 'Tell me what the app should do and who will use it. Are you thinking iOS, Android, or both?' },
  { text: 'AI Automation', response: 'What repetitive task would you hand off to an AI assistant? Tell me about the process and the tools you use today.' },
  { text: 'Explore SaaS Solutions', response: 'Let’s start with your product idea. What problem would your SaaS solve, and what would the first version need?' },
  { text: 'Explore Pricing', response: 'Pricing depends on scope, integrations, and timeline. What are you building, and do you have a budget range in mind?' },
  { text: 'Discuss a Project', response: 'I’d love to hear about it. What outcome are you after, and when would you like the project ready?' },
  { text: 'Just Chat with Santa', response: 'Ho ho ho! What’s on your wish list this year? A new idea, a tricky tech question, or just a little holiday cheer?' },
] as const

export async function mockAdapter(messages: readonly ChatMessage[], signal: AbortSignal) {
  await new Promise<void>((resolve, reject) => {
    signal.throwIfAborted()
    const cancel = () => { window.clearTimeout(timer); reject(signal.reason) }
    const timer = window.setTimeout(() => { signal.removeEventListener('abort', cancel); resolve() }, 760)
    signal.addEventListener('abort', cancel, { once: true })
  })
  const last = messages.at(-1)?.text.trim().toLowerCase()
  return quickActions.find(action => action.text.toLowerCase() === last)?.response
    ?? 'Thanks for sharing! In a real project kickoff, I’d ask about your main goal, target users, and timeline. Which of those would you like to start with?'
}

/** Route production requests through your own server; never pass a provider key here. */
export function createEndpointAdapter(endpoint: string): NonNullable<SantaConfig['adapter']> {
  return async (messages, signal) => {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal,
    })
    if (!response.ok) throw new Error('Unable to reach the assistant')
    const body: { reply?: unknown } = await response.json()
    if (typeof body.reply !== 'string' || !body.reply.trim()) throw new Error('Invalid assistant reply')
    return body.reply
  }
}
