'use client'

import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react'
import { seasonalConfig, getSeason } from './season'

const ChristmasHero = lazy(() => import('./ChristmasHero'))

class HolidayBoundary extends Component<{ children: ReactNode; original: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.original : this.props.children }
}

export default function HolidaySwitch({ children }: { children: ReactNode }) {
  // A static Next page can be cached through the holidays. Recheck on the device.
  const [greeting, setGreeting] = useState<string | null>(null)
  useEffect(() => {
    const refresh = () => setGreeting(getSeason(seasonalConfig.mode))
    refresh()
    const timer = window.setInterval(refresh, 15000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  if (!greeting) return <>{children}</>
  return <HolidayBoundary original={children}>
    <Suspense fallback={children}><ChristmasHero greeting={greeting}/></Suspense>
  </HolidayBoundary>
}
