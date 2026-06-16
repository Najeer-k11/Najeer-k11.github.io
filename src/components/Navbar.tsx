import React, { useEffect, useRef, useState } from 'react'
import { Magnetic } from './Magnetic'
import { scrollToSection } from '../hooks/useSmoothScroll'
import { gsap } from '../lib/gsap'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const barRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    gsap.fromTo(el, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 })
  }, [])

  useEffect(() => {
    const m = menuRef.current
    if (!m) return
    if (open) {
      document.body.style.overflow = 'hidden'
      gsap.set(m, { display: 'flex' })
      gsap.fromTo(m, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power4.inOut' })
      gsap.fromTo(
        m.querySelectorAll('[data-mlink]'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, delay: 0.25, ease: 'power3.out' },
      )
    } else {
      document.body.style.overflow = ''
      gsap.to(m, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.5,
        ease: 'power4.inOut',
        onComplete: () => gsap.set(m, { display: 'none' }),
      })
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    // wait for menu close animation on mobile before scrolling
    setTimeout(() => scrollToSection(href), open ? 350 : 0)
  }

  return (
    <>
      <header
        ref={barRef}
        className={`fixed inset-x-0 top-0 z-[1000] transition-colors duration-500 ${
          scrolled ? 'bg-[#0a0a0b]/70 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          <button
            onClick={() => go('#top')}
            data-cursor="Top"
            className="font-[ZenDots] text-sm tracking-[0.25em] text-[#EDE8E3] sm:text-base"
          >
            V<span className="text-[#F03F24]">N</span>K
          </button>

          <ul className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="group relative font-[Outfit] text-sm uppercase tracking-widest text-[#EDE8E3]/80 transition-colors hover:text-[#EDE8E3]"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F03F24] transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Magnetic>
              <button
                onClick={() => go('#contact')}
                data-cursor="Say hi"
                className="rounded-full border border-[#EDE8E3]/30 px-5 py-2 font-[Outfit] text-sm uppercase tracking-widest text-[#EDE8E3] transition-colors hover:border-[#F03F24] hover:text-[#F03F24]"
              >
                Let&apos;s talk
              </button>
            </Magnetic>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="relative z-[1001] flex h-8 w-9 flex-col items-end justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-0.5 bg-[#EDE8E3] transition-all duration-300 ${open ? 'w-7 translate-y-2 rotate-45' : 'w-7'}`}
            />
            <span className={`h-0.5 w-5 bg-[#EDE8E3] transition-all duration-300 ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span
              className={`h-0.5 bg-[#EDE8E3] transition-all duration-300 ${open ? 'w-7 -translate-y-2 -rotate-45' : 'w-7'}`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile fullscreen menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-[999] hidden flex-col items-center justify-center gap-8 bg-[#0a0a0b] md:hidden"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        {links.map((l, i) => (
          <button
            key={l.href}
            data-mlink
            onClick={() => go(l.href)}
            className="font-[ZenDots] text-3xl uppercase tracking-wider text-[#EDE8E3]"
          >
            <span className="mr-3 font-[Outfit] text-sm text-[#F03F24]">0{i + 1}</span>
            {l.label}
          </button>
        ))}
      </div>
    </>
  )
}
