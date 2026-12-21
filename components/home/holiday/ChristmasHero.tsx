"use client"
import Countdown from './Countdown'
import "./holiday.css"
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import TreeFallback, { StarArtwork } from './TreeFallback'
import { randomFrom } from './treeGeometry'
import type { Interaction } from './NeuralScene'

const NeuralScene = lazy(() => import('./NeuralScene'))
function Icon({ direction = 'up' }: { direction?: 'up' | 'right' | 'down' }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-[17px] shrink-0"><path
    d={direction === 'up' ? 'M5 15 15 5M6 5h9v9' : direction === 'down' ? 'M10 3v13m-5-5 5 5 5-5' : 'M3 10h13m-5-5 5 5-5 5'}
    stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"/></svg>
}

function Action({ primary, reduced }: { primary?: boolean; reduced: boolean }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const spring = { stiffness: 290, damping: 20 }
  const mx = useSpring(x, spring), my = useSpring(y, spring)
  return <motion.a href={primary ? '/contact' : '/portfolio'} style={{ color: primary ? "#02050b" : "#f8fafc", ...(reduced ? {} : { x: mx, y: my }) }}
    onPointerMove={event => {
      if (reduced || event.pointerType !== 'mouse') return
      const rect = event.currentTarget.getBoundingClientRect()
      x.set((event.clientX - rect.left - rect.width / 2) * .085)
      y.set((event.clientY - rect.top - rect.height / 2) * .15)
    }} onPointerLeave={() => { x.set(0); y.set(0) }} whileTap={reduced ? undefined : { scale: .97 }}
    className={`group inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border px-4 text-sm font-bold transition-colors sm:min-h-[55px] sm:gap-3.5 sm:px-6 ${primary
      ? 'border-[#f8fafc] bg-[#f8fafc] text-[#02050b] shadow-[0_2px_27px_#a0d7ff28] hover:border-[#ffe6ac] hover:bg-[#ffe6ac]'
      : 'border-[#b4cbea]/34 bg-[#071324]/54 text-[#f8fafc] hover:border-[#b7d4f4]/65 hover:bg-[#193452]/65'}`}>
    {primary ? 'Start Your Project' : 'Explore Our Work'} <span className={`transition-transform group-hover:translate-x-0.5 ${primary ? 'group-hover:-translate-y-0.5' : ''}`}><Icon direction={primary ? 'up' : 'right'}/></span>
  </motion.a>
}

function makeSnow() {
  const random = randomFrom(6321)
  return [740, 280, 48].map((n, layer) => {
    let path = ''
    for (let i = 0; i < n; i++) {
      const x = (random() * 1440).toFixed(1), y = (random() * 920).toFixed(1)
      const length = [0.18, .50, 1.2][layer] + random() * [.5, .7, 1.45][layer]
      path += `M${x} ${y}h${length.toFixed(1)}`
    }
    return path
  })
}
const snowPaths = makeSnow()

function Atmosphere({ festive, paused, layer }: { festive: boolean; paused: boolean; layer: React.RefObject<HTMLDivElement | null> }) {
  const [imageFailed, setImageFailed] = useState(false)
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_77%_45%,#112c52_0%,#08172f_30%,#02050b_78%)]">
    {festive && <>
      <div ref={layer} className="absolute -inset-3 transition-transform duration-700 ease-out motion-reduce:transition-none">
        {!imageFailed && <img src="/aether-winter-2026.webp" alt="" onError={() => setImageFailed(true)} fetchPriority="high" className="size-full object-cover object-[59%_center] max-lg:object-[69%_center]"/>}
        {imageFailed && <svg className="size-full" viewBox="0 0 1440 920" preserveAspectRatio="xMidYMid slice"><path d="m0 668 130-25 66-24 62 23 65-49 74 39 89-21 75 43 127-76 67 34 65-92 45 53 38-20 85 74 56-25 43 16 43-33 79 46 141 24v260H0Z" fill="#081426"/><path d="M0 669h1440" stroke="#5b9cce" opacity=".24"/></svg>}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#02050bed_0%,#02050bdc_25%,#02050b75_46%,#02050b0a_69%,#02050b25_100%)] max-lg:bg-[linear-gradient(180deg,#02050ba6_0%,#02050bd9_24%,#02050b69_52%,#02050b12_76%,#02050b96_100%)]"/>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_61%_at_82%_6%,#00000026_0%,#00000026_64%,#0000_100%),linear-gradient(0deg,#02050be6_0%,#02050b00_24%,#02050b00_83%,#02050b75_100%)]"/>
      <div className="absolute inset-0 [mask-image:linear-gradient(90deg,transparent,#000_55%)]">
        <svg className="absolute inset-0 size-full overflow-hidden" viewBox="0 0 1440 920" preserveAspectRatio="xMidYMid slice">
          {snowPaths.map((d, i) => <g key={i} className="motion-safe:animate-(--snow)" style={{ '--snow': `aether-snow-drift ${[39, 24, 17][i]}s linear infinite`, animationPlayState: paused ? 'paused' : 'running' } as React.CSSProperties}
            fill="none" stroke={i === 2 ? '#dbf3ff' : '#aad9ff'} strokeWidth={[.88, 1.42, 2.55][i]} strokeLinecap="round" opacity={[.43, .53, .62][i]}>
            <path d={d}/><path d={d} transform="translate(80 -920)"/>
          </g>)}
        </svg>
        <span className="absolute right-[21%] top-[14%] h-px w-28 -rotate-[29deg] bg-gradient-to-r from-transparent to-[#d1ebff] opacity-0 motion-safe:animate-[aether-shooting-star_15s_ease-out_infinite]" style={{ animationPlayState: paused ? 'paused' : 'running' }}/>
      </div>
    </>}
  </div>
}

class SceneBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFail() }
  render() { return this.state.failed ? null : this.props.children }
}

function useSceneSettings() {
  const [reduced, setReduced] = useState(true)
  const [density, setDensity] = useState(0)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compact = window.matchMedia('(max-width: 767px)')
    const tablet = window.matchMedia('(max-width: 1023px)')
    const update = () => {
      setReduced(motion.matches)
      const cores = navigator.hardwareConcurrency || 4
      setDensity(compact.matches ? 5700 : tablet.matches ? 9600 : cores >= 8 ? 32000 : 19200)
    }
    const visibility = () => setHidden(document.hidden)
    visibility()
    update()
    for (const query of [motion, compact, tablet]) query.addEventListener('change', update)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      for (const query of [motion, compact, tablet]) query.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  return { reduced, density, hidden }
}

function InteractiveTree({ input, density, reduced, paused }: { input: React.RefObject<Interaction>; density: number; reduced: boolean; paused: boolean }) {
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [pulse, setPulse] = useState(0)
  const fail = useCallback(() => { setFailed(true); setReady(false) }, [])
  const reveal = useCallback(() => setReady(true), [])
  const live = ready && !failed
  useEffect(() => {
    if (!pulse) return
    const timeout = window.setTimeout(() => setPulse(0), 1100)
    return () => window.clearTimeout(timeout)
  }, [pulse])
  return (
    <div className="group/tree relative z-10 mx-auto h-[clamp(345px,107vw,620px)] w-full max-w-[730px] lg:absolute lg:inset-y-[clamp(98px,11svh,130px)] lg:bottom-[63px] lg:right-0 lg:h-auto lg:w-[54%] lg:max-w-none"
      data-renderer={live ? 'webgl' : 'svg'}>
      <StarArtwork key={pulse ? `burst-${pulse}` : 'star'} energized={!!pulse} paused={paused}/>
      {!live && <TreeFallback/>}
      {!failed && density > 0 && <div className={`pointer-events-none absolute inset-0 ${live ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
        <SceneBoundary onFail={fail}><Suspense fallback={null}>
          <NeuralScene input={input} density={density} reduced={reduced} paused={paused} onReady={reveal} onFail={fail}/>
        </Suspense></SceneBoundary>
      </div>}
      <button type="button" aria-label="Energize the neural Christmas tree"
        onPointerEnter={() => { input.current.hover = true }} onPointerLeave={() => { input.current.hover = false }}
        onFocus={() => { input.current.hover = true }} onBlur={() => { input.current.hover = false }}
        onClick={() => { input.current.pulse++; setPulse(input.current.pulse) }}
        className="absolute inset-x-[14%] bottom-[16%] top-[3%] cursor-pointer rounded-[45%] outline-offset-[-3px] focus-visible:outline-[#e5f8ff]"/>
      <span className="sr-only" role="status">{pulse ? 'Golden energy released through the tree.' : ''}</span>
    </div>
  )
}

export default function ChristmasHero({ greeting }: { greeting: string }) {
  const { reduced, density, hidden } = useSceneSettings()
  const [offscreen, setOffscreen] = useState(false)
  const hero = useRef<HTMLElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const input = useRef<Interaction>({ x: 0, y: 0, scroll: 0, hover: false, pulse: 0 })
  useEffect(() => {
    const element = hero.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!greeting || reduced) {
      if (layer.current) layer.current.style.transform = ''
      return
    }
    let frame = 0
    const update = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const { x, y, scroll } = input.current
        if (layer.current) layer.current.style.transform = `translate3d(${x * -7}px, ${y * -5 + scroll * 10}px, 0)`
      })
    }
    const scroll = () => { input.current.scroll = Math.min(1, window.scrollY / window.innerHeight); update() }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      input.current.x = (event.clientX / window.innerWidth - .5) * 2
      input.current.y = (event.clientY / window.innerHeight - .5) * 2
      update()
    }
    const reset = () => { input.current.x = 0; input.current.y = 0; update() }
    const element = hero.current
    element?.addEventListener('pointermove', move)
    element?.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      element?.removeEventListener('pointermove', move)
      element?.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', scroll)
      cancelAnimationFrame(frame)
    }
  }, [greeting, reduced])
  return (
    <div className="aether-holiday">
      <section data-aether-holiday="" ref={hero} aria-labelledby="headline" className="relative isolate min-h-svh overflow-hidden bg-[#02050b] text-white">
        <Atmosphere festive={!!greeting} paused={hidden || offscreen} layer={layer}/>
        <div className="relative mx-auto flex min-h-svh max-w-[1600px] flex-col pt-[calc(68px+env(safe-area-inset-top))] lg:min-h-[max(760px,100svh)] lg:justify-center lg:pb-[68px] lg:pt-[calc(77px+env(safe-area-inset-top))]">
          <div className="pointer-events-none relative z-20 px-6 pt-10 sm:px-10 sm:pt-12 lg:w-[57%] lg:py-8 lg:pl-[5.1%] lg:pr-0">
            {greeting && <div className="mb-7 flex w-fit items-center gap-2.5 rounded-full border border-[#eac17a]/30 bg-[#eac17a]/7 px-3.5 py-2 text-sm font-semibold leading-5 text-[#ffdb97] sm:mb-8 sm:px-4">
              <span className="text-[17px] leading-none text-[#ffe6ac] drop-shadow-[0_0_5px_#f8bd67b0] motion-safe:animate-[aether-star-breathe_5s_ease-in-out_infinite]" aria-hidden="true">✦</span>{greeting}
            </div>}
            <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold tracking-[.16em] text-[#efc988] sm:mb-5 sm:text-sm sm:tracking-[.21em]">
              <span className="h-px w-7 shrink-0 bg-[#efc988]/75"/>HUMAN-LED · AI-POWERED
            </div>
            <h1 id="headline" className="holiday-display text-[clamp(28px,9.1vw,64px)] font-semibold leading-[1.03] tracking-[-.055em] lg:text-[clamp(50px,5vw,80px)]">
              <span className="block text-[#f8fafc]">We Build Software.</span>{' '}
              <span className="block text-[#dce6f1]">We Engineer</span>{' '}
              <span className="block w-fit bg-[linear-gradient(105deg,#ecfbff_0%,#a3eaff_58%,#79caff_100%)] bg-clip-text pb-[.09em] text-transparent">Intelligence.</span>
            </h1>
            <p className="mt-4 max-w-[550px] text-[17px] leading-[1.6] text-[#c4d0df] sm:mt-5 sm:text-[18px] xl:text-[19px]">
              Aether AI Solutions builds web and mobile apps, SaaS platforms and AI agents that automate everyday work.
              You work directly with our founder from the first call to launch.
            </p>
            <div className="pointer-events-auto mt-7 flex w-fit flex-wrap gap-2.5 sm:mt-8 sm:gap-3.5">
              <Action primary reduced={reduced}/><Action reduced={reduced}/>
            </div>
            <Countdown/>
          </div>
          {greeting && <InteractiveTree input={input} density={density} reduced={reduced} paused={offscreen || hidden}/>}
          <div className="relative z-20 mx-6 mt-auto flex flex-wrap items-center justify-between gap-x-4 border-t border-[#b5d6ff]/18 pb-[env(safe-area-inset-bottom)] sm:mx-10 lg:absolute lg:inset-x-[5.1%] lg:bottom-0 lg:mx-0">
            <span className="flex min-h-11 items-center gap-2.5 py-2 text-xs font-semibold leading-5 tracking-[.145em] text-[#c2d1e2] lg:min-h-[63px]"><span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#eac17a]"/>FOUNDER-LED ENGINEERING · BUILT IN INDIA · GLOBAL DELIVERY</span>
            <a href="#aether-holiday-quotes" className="group flex min-h-11 items-center gap-2.5 text-xs font-semibold tracking-[.17em] text-[#eaf1f9] hover:text-[#ffe6ac] lg:min-h-[63px]"><span>SCROLL TO EXPLORE</span><span className="transition-transform group-hover:translate-y-1"><Icon direction="down"/></span></a>
          </div>
        </div>
      </section>
      <section id="aether-holiday-quotes" className="text-white scroll-mt-[77px] border-t border-[#adcbef]/11 bg-[#050b16]">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:px-[5.1%] lg:py-24">
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[.13em] text-[#efc988]"><span className="h-px w-7 bg-[#efc988]"/>HOW AETHER WORKS</p>
            <h2 className="holiday-display text-[clamp(35px,5vw,66px)] font-semibold leading-[1.05] tracking-[-.055em]">Work directly with<br/><span className="text-[#a7e6ff]">your engineer.</span></h2>
          </div>
          <div className="lg:pl-12">
            <p className="text-[18px] leading-[1.7] text-[#c4d0df]">
              I’m Akash Rajpoot, founder of Aether AI Solutions. I plan and build your product with you.
              I use AI to explore designs, write code and test features. I review the work and make the final engineering decisions.
            </p>
            <a href="/about" className="group mt-4 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[#ffe6ac]">Meet the founder <Icon/></a>
          </div>
        </div>
      </section>
    </div>
  )
}

