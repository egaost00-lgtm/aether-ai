type Recognition = {
  lang: string
  interimResults: boolean
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onend: (() => void) | null
  onerror: ((event: { error: string }) => void) | null
  start: () => void
  abort: () => void
}

export function startSantaMic(onText: (text: string) => void, onEnd: () => void, onError: (message: string) => void) {
  const browser = window as Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
  const Engine = browser.SpeechRecognition ?? browser.webkitSpeechRecognition
  if (!Engine) throw new Error('Voice input is unavailable in this browser.')
  const mic = new Engine()
  mic.lang = 'en-US'
  mic.interimResults = false
  mic.onresult = event => {
    const text = event.results[0]?.[0]?.transcript
    if (text) onText(text)
  }
  mic.onerror = event => { if (event.error !== 'aborted') onError('Microphone input wasn’t available. You can still type your message.') }
  mic.onend = onEnd
  mic.start()
  return () => mic.abort()
}

export function speakAsSanta(text: string, voiceName: string | undefined, onEnd: () => void) {
  if (!('speechSynthesis' in window)) { onEnd(); return }
  const utterance = new SpeechSynthesisUtterance(text)
  const voices = window.speechSynthesis.getVoices()
  utterance.voice = voices.find(voice => voice.name === voiceName)
    ?? voices.find(voice => /^(en-US|en-GB)$/.test(voice.lang) && /Daniel|Alex|David|Guy|George/.test(voice.name))
    ?? null
  utterance.lang = utterance.voice?.lang ?? 'en-US'
  utterance.pitch = 0.73
  utterance.rate = 0.88
  utterance.onend = onEnd
  utterance.onerror = onEnd
  window.speechSynthesis.speak(utterance)
}

export function playSantaBell() {
  if (!('AudioContext' in window)) return
  try {
    const context = new AudioContext()
    const now = context.currentTime
    const gain = context.createGain()
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.035, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65)
    gain.connect(context.destination)
    const bell = context.createOscillator()
    bell.type = 'sine'
    bell.frequency.value = 1174.66
    bell.connect(gain)
    bell.onended = () => { void context.close().catch(() => {}) }
    bell.start(now)
    bell.stop(now + 0.68)
  } catch { /* Audio is optional. */ }
}
