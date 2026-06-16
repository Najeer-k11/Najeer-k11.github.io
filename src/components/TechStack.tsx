import React, { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

interface TechItem {
  name: string
  icon: string
  color: string
}

const devicon = (p: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${p}.svg`

const techStack: TechItem[] = [
  { name: 'Flutter', icon: devicon('flutter/flutter-original'), color: '#02569B' },
  { name: 'Dart', icon: devicon('dart/dart-original'), color: '#0175C2' },
  { name: 'React', icon: devicon('react/react-original'), color: '#61DAFB' },
  { name: 'TypeScript', icon: devicon('typescript/typescript-original'), color: '#3178C6' },
  { name: 'Python', icon: devicon('python/python-original'), color: '#3776AB' },
  { name: 'C++', icon: devicon('cplusplus/cplusplus-original'), color: '#00599C' },
  { name: 'Java', icon: devicon('java/java-original'), color: '#EA2D2E' },
  { name: 'Firebase', icon: devicon('firebase/firebase-plain'), color: '#FFCA28' },
]

const marquee = ['Flutter', 'Dart', 'UI Engineering', 'React', 'TypeScript', 'Python', 'Animation', 'C++', 'Java', 'Firebase', 'Mobile', 'Design Systems']

export const TechStack: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(grid.children, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: grid, start: 'top 85%', once: true },
      })
    }, grid)
    return () => ctx.revert()
  }, [])

  return (
    <section id="stack" className="relative w-full scroll-mt-24 overflow-hidden py-28 sm:py-36">
      {/* Marquee band */}
      <div className="select-none border-y border-white/10 py-6">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...marquee, ...marquee].map((m, i) => (
            <span
              key={i}
              className="font-[ZenDots] text-2xl uppercase tracking-wide text-[#EDE8E3]/80 sm:text-4xl"
            >
              {m}
              <span className="mx-10 text-[#F03F24]">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-24 w-full max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex items-center gap-4 font-[Outfit] text-xs uppercase tracking-[0.3em] text-[#F03F24]">
          <span>(02)</span>
          <span className="text-[#EDE8E3]/50">Toolkit</span>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {techStack.map((tech) => (
            <div
              key={tech.name}
              data-cursor={tech.name}
              className="group relative flex flex-col items-center justify-center gap-4 bg-[#0a0a0b] px-6 py-12 transition-colors duration-500 hover:bg-[#111]"
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(circle at center, ${tech.color}22 0%, transparent 70%)` }}
              />
              <img
                src={tech.icon}
                alt={tech.name}
                loading="lazy"
                className="relative h-12 w-12 object-contain grayscale transition-all duration-500 group-hover:scale-110 group-hover:grayscale-0 sm:h-14 sm:w-14"
              />
              <span className="relative font-[Outfit] text-sm font-medium text-[#EDE8E3]/70 transition-colors group-hover:text-[#EDE8E3]">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
