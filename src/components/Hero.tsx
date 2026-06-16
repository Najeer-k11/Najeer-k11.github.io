import React, { useEffect, useRef } from 'react'
import { HeroCanvas } from '../effects/HeroCanvas'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { splitWords } from '../lib/splitText'
import { scrollToSection } from '../hooks/useSmoothScroll'

interface HeroProps {
  ready: boolean
}

export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const l1Ref = useRef<HTMLSpanElement>(null)
  const l2Ref = useRef<HTMLSpanElement>(null)
  const played = useRef(false)

  useEffect(() => {
    if (!ready || played.current) return
    played.current = true
    const root = rootRef.current
    if (!root) return

    if (prefersReducedMotion()) {
      gsap.set(root.querySelectorAll('[data-fade]'), { opacity: 1, y: 0 })
      return
    }

    const words: HTMLElement[] = []
    if (l1Ref.current) words.push(...splitWords(l1Ref.current))
    if (l2Ref.current) words.push(...splitWords(l2Ref.current))

    const fades = root.querySelectorAll('[data-fade]')
    // Elements carry a Tailwind `opacity-0` as anti-FOUC state; set the start
    // explicitly and animate *to* visible (a `.from` here would target 0).
    gsap.set(fades, { opacity: 0, y: 24 })

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from(words, { yPercent: 120, duration: 1.1, stagger: 0.09 }).to(
      fades,
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
      '-=0.6'
    )

    // Parallax drift on the title as you scroll out of the hero.
    const drift = gsap.to(root.querySelector('[data-title]'), {
      yPercent: -18,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    })

    return () => {
      tl.kill()
      drift.scrollTrigger?.kill()
    }
  }, [ready])

  return (
    <section
      id='top'
      ref={rootRef}
      className='relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden'
    >
      <HeroCanvas />

      {/* subtle grid lines */}
      <div className='pointer-events-none absolute inset-0 z-[1] opacity-[0.06]'>
        <div className='mx-auto grid h-full max-w-7xl grid-cols-4 px-5 sm:px-8'>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className='border-l border-white/40 last:border-r' />
          ))}
        </div>
      </div>

      <div className='relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8'>
        {/* top meta row */}
        <div className='mb-8 flex items-center justify-between font-[Outfit] text-[11px] uppercase tracking-[0.25em] text-[#EDE8E3]/50 sm:text-xs'>
          <span data-fade className='opacity-0'>
            Hyderabad, IN
          </span>
          <span data-fade className='hidden opacity-0 sm:inline'>
            Available for work
          </span>
          <span data-fade className='opacity-0'>
            © 2026
          </span>
        </div>

        {/* status pill */}
        <div data-fade className='mb-6 opacity-0'>
          <span className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-[Outfit] text-xs uppercase tracking-widest text-[#EDE8E3]/80 backdrop-blur-sm'>
            <span className='relative flex h-2 w-2'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F03F24] opacity-75' />
              <span className='relative inline-flex h-2 w-2 rounded-full bg-[#F03F24]' />
            </span>
            App Developer · UI Engineer
          </span>
        </div>

        {/* name */}
        <h1 data-title className='font-[ZenDots] leading-[0.95] text-[#EDE8E3]'>
          <span
            ref={l1Ref}
            className='block text-[14vw] sm:text-[12vw] lg:text-[10rem]'
          >
            VENKATA
          </span>
          <span
            ref={l2Ref}
            className='block text-[14vw] text-[#F03F24] sm:text-[12vw] lg:text-[10rem]'
          >
            NAJEER
          </span>
        </h1>

        {/* bottom row */}
        <div className='mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end'>
          <p
            data-fade
            className='max-w-md font-[Outfit] text-base leading-relaxed text-[#EDE8E3]/70 opacity-0 sm:text-lg'
          >
            I design and build expressive mobile apps and interfaces — Flutter
            packages, polished UI, and products that feel alive.
          </p>

          <button
            data-fade
            data-cursor='Scroll'
            onClick={() => scrollToSection('#about')}
            className='group flex items-center gap-3 font-[Outfit] text-sm uppercase tracking-widest text-[#EDE8E3]/70 opacity-0 transition-colors hover:text-[#EDE8E3]'
          >
            <span className='flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-[#F03F24]'>
              <svg
                width='14'
                height='14'
                viewBox='0 0 14 14'
                fill='none'
                className='animate-bounce'
              >
                <path
                  d='M7 1v12M2 8l5 5 5-5'
                  stroke='currentColor'
                  strokeWidth='1.5'
                />
              </svg>
            </span>
            Scroll
          </button>
        </div>
      </div>
    </section>
  )
}
