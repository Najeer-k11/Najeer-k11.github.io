import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'

let lenisInstance: Lenis | null = null

/** Smoothly scroll to a section by id (or top), falling back to native scroll. */
export const scrollToSection = (target: string): void => {
  const el = target === '#top' ? document.body : document.querySelector(target)
  if (!el) return
  if (lenisInstance) {
    lenisInstance.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 })
  } else {
    ;(el as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/**
 * Drives Lenis smooth scrolling off GSAP's ticker so ScrollTrigger and the
 * inertial scroll stay perfectly in sync. Disabled when the user prefers
 * reduced motion or on coarse pointers where native scroll feels better.
 */
export const useSmoothScroll = (): void => {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (coarse) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisInstance = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])
}
