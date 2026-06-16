import React, { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * A two-part custom cursor: an instant dot and a lagging ring that enlarges
 * over interactive elements. Hidden on touch / coarse pointers.
 */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    if (!dot || !ring || !label) return

    const xToDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' })
    const yToDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' })
    const xToRing = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3' })
    const yToRing = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3' })
    const xToLabel = gsap.quickTo(label, 'x', { duration: 0.4, ease: 'power3' })
    const yToLabel = gsap.quickTo(label, 'y', { duration: 0.4, ease: 'power3' })

    let visible = false
    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
      }
      xToDot(e.clientX)
      yToDot(e.clientY)
      xToRing(e.clientX)
      yToRing(e.clientY)
      xToLabel(e.clientX)
      yToLabel(e.clientY)
    }

    const onLeave = () => {
      visible = false
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 })
    }

    const grow = (text?: string) => {
      gsap.to(ring, { scale: 1.8, borderColor: 'rgba(240,63,36,0.9)', duration: 0.3 })
      gsap.to(dot, { scale: 0.4, duration: 0.3 })
      if (text) {
        label.textContent = text
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.3 })
      }
    }
    const shrink = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(237,232,227,0.5)', duration: 0.3 })
      gsap.to(dot, { scale: 1, duration: 0.3 })
      gsap.to(label, { opacity: 0, scale: 0.6, duration: 0.3 })
    }

    // Event delegation via mouseover/mouseout — these bubble, so we only
    // need a single listener for all [data-cursor] elements (including those
    // that mount dynamically later).  No MutationObserver needed.
    let currentCursorEl: HTMLElement | null = null

    const handleMouseOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('[data-cursor]') as HTMLElement | null
      if (el && el !== currentCursorEl) {
        currentCursorEl = el
        grow(el.dataset.cursor || undefined)
      }
    }
    const handleMouseOut = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('[data-cursor]') as HTMLElement | null
      if (el && el === currentCursorEl) {
        currentCursorEl = null
        shrink()
      }
    }

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseover', handleMouseOver)
    document.documentElement.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseover', handleMouseOver)
      document.documentElement.removeEventListener('mouseout', handleMouseOut)
    }
  }, [])

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-0 mix-blend-difference"
        style={{ borderColor: 'rgba(237,232,227,0.5)' }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F03F24] opacity-0"
      />
      <div
        ref={labelRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 translate-y-6 rounded-full bg-[#F03F24] px-3 py-1 font-[Outfit] text-xs font-semibold uppercase tracking-wider text-white opacity-0"
        style={{ transform: 'translate(-50%, 24px)' }}
      />
    </>
  )
}
