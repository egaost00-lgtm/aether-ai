'use client'
import { useEffect, useRef } from 'react'
import { mountClock } from './clock'
import './countdown.css'

export default function Countdown() {
  const host=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if(host.current) return mountClock(host.current)
  },[])
  return <div className="ac-host" ref={host}/>
}
