import React, { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** translateY distance in px */
  y?: number
  delay?: number
  /** stagger direct children instead of animating as one block */
  stagger?: boolean
  as?: React.ElementType
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  y = 40,
  delay = 0,
  stagger = false,
  as: Tag = 'div',
}) => {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 })
      return
    }

    const targets = stagger ? Array.from(el.children) : el
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay,
          ease: 'power3.out',
          stagger: stagger ? 0.08 : 0,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        },
      )
    }, el)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [y, delay, stagger])

  return (
    <Tag ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </Tag>
  )
}
