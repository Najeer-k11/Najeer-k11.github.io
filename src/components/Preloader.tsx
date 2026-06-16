import React, { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

interface PreloaderProps {
  onComplete: () => void
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    document.body.style.overflow = 'hidden'

    const finish = () => {
      document.body.style.overflow = ''
      setDone(true)
      onComplete()
    }

    if (prefersReducedMotion()) {
      const id = setTimeout(finish, 400)
      return () => clearTimeout(id)
    }

    const count = { v: 0 }
    const tl = gsap.timeline({ onComplete: finish })

    tl.to(count, {
      v: 100,
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counterRef.current) counterRef.current.textContent = String(Math.round(count.v)).padStart(3, '0')
      },
    })
      .to(barRef.current, { scaleX: 1, duration: 2, ease: 'power2.inOut' }, 0)
      .to(nameRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.3)
      .to([nameRef.current, counterRef.current, barRef.current?.parentElement ?? null], {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power2.in',
      })
      .to(root, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.1')

    return () => {
      tl.kill()
      document.body.style.overflow = ''
    }
  }, [onComplete])

  if (done) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0a0a0b]"
    >
      <div
        ref={nameRef}
        className="mb-8 translate-y-6 text-center font-[ZenDots] text-2xl uppercase tracking-[0.3em] text-[#EDE8E3] opacity-0 sm:text-3xl"
      >
        Venkata <span className="text-[#F03F24]">Najeer</span>
      </div>
      <div className="flex w-64 flex-col items-center gap-3 sm:w-80">
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-[#F03F24]" />
        </div>
        <span
          ref={counterRef}
          className="self-end font-[Outfit] text-sm tabular-nums tracking-widest text-white/50"
        >
          000
        </span>
      </div>
    </div>
  )
}
