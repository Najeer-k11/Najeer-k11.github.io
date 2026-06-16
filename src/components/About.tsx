import React, { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { splitWords } from '../lib/splitText'

const stats = [
  { value: 300, suffix: '+', label: 'Package downloads' },
  { value: 2, suffix: '', label: 'Published Flutter packages' },
  { value: 5, suffix: '+', label: 'Core technologies' },
  { value: 100, suffix: '%', label: 'Commitment to craft' },
]

const Counter: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.textContent = `${value}${suffix}`
      return
    }
    const obj = { v: 0 }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: value,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => (el.textContent = `${Math.round(obj.v)}${suffix}`),
        }),
    })
    return () => st.kill()
  }, [value, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export const About: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const heading = headingRef.current
    if (!root || !heading) return
    if (prefersReducedMotion()) return

    const words = splitWords(heading)
    const ctx = gsap.context(() => {
      gsap.from(words, {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.04,
        scrollTrigger: { trigger: heading, start: 'top 80%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mb-14 flex items-center gap-4 font-[Outfit] text-xs uppercase tracking-[0.3em] text-[#F03F24]">
        <span>(01)</span>
        <span className="text-[#EDE8E3]/50">About</span>
      </div>

      <h2
        ref={headingRef}
        className="max-w-5xl font-[Outfit] text-3xl font-light leading-[1.25] text-[#EDE8E3] sm:text-5xl lg:text-[3.5rem]"
      >
        I&apos;m a developer who lives where engineering meets design — crafting
        mobile experiences with Flutter, shipping reusable UI packages, and
        obsessing over the details that make interfaces feel effortless.
      </h2>

      <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-white/10 pt-12 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-[Outfit] text-5xl font-bold tabular-nums text-[#EDE8E3] sm:text-6xl">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-3 font-[Outfit] text-sm text-[#EDE8E3]/50">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
