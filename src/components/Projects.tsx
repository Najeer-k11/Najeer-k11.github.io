import React, { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

interface Project {
  title: string
  description: string
  tags: string[]
  link: string
  meta: string
  year: string
}

const projects: Project[] = [
  {
    title: 'accordion_mnml',
    description: 'A minimal Accordion widget with smooth opening animations — a platform-independent UI package for Flutter.',
    tags: ['Flutter', 'Dart', 'Animation'],
    link: 'https://pub.dev/packages/accordion_mnml',
    meta: 'pub.dev · 140+ downloads',
    year: '2024',
  },
  {
    title: 'flutter_image_grids',
    description: 'Stylish image grids with an interactive viewer — a platform-independent package for building beautiful image layouts.',
    tags: ['Flutter', 'Dart', 'UI Package'],
    link: 'https://pub.dev/packages/flutter_image_grids',
    meta: 'pub.dev · 160+ downloads',
    year: '2024',
  },
  {
    title: 'AnimeCrunch',
    description: 'A Flutter-based anime info application with a modern UI and smooth, fluid user experience.',
    tags: ['Flutter', 'Mobile App', 'Dart'],
    link: 'https://github.com/Najeer-k11/AnimeApp',
    meta: 'GitHub · Mobile app',
    year: '2023',
  },
]

const ProjectRow: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="View"
      className="group relative block border-t border-white/10 py-8 last:border-b sm:py-10"
    >
      {/* hover fill */}
      <span className="absolute inset-0 origin-bottom scale-y-0 bg-[#F03F24] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />

      <div className="relative flex flex-col gap-4 px-2 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="flex items-start gap-5 sm:items-center sm:gap-8">
          <span className="font-[Outfit] text-sm text-[#EDE8E3]/40 transition-colors group-hover:text-black/60">
            0{index + 1}
          </span>
          <div>
            <h3 className="font-[ZenDots] text-2xl text-[#EDE8E3] transition-colors duration-300 group-hover:text-black sm:text-4xl lg:text-5xl">
              {project.title}
            </h3>
            <p className="mt-3 max-w-xl font-[Outfit] text-sm text-[#EDE8E3]/55 transition-colors duration-300 group-hover:text-black/70 sm:text-base">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-3 py-1 font-[Outfit] text-xs text-[#EDE8E3]/70 transition-colors duration-300 group-hover:border-black/30 group-hover:text-black/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 self-end sm:flex-col sm:items-end sm:gap-3 sm:self-center">
          <span className="font-[Outfit] text-xs uppercase tracking-widest text-[#EDE8E3]/40 transition-colors group-hover:text-black/60">
            {project.year}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-[#EDE8E3] transition-all duration-300 group-hover:border-black group-hover:bg-black group-hover:text-[#F03F24]">
            <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </a>
  )
}

export const Projects: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-row]', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-rows]', start: 'top 80%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="work"
      ref={rootRef}
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-4 font-[Outfit] text-xs uppercase tracking-[0.3em] text-[#F03F24]">
            <span>(03)</span>
            <span className="text-[#EDE8E3]/50">Selected work</span>
          </div>
          <h2 className="font-[ZenDots] text-4xl text-[#EDE8E3] sm:text-6xl">
            Featured <span className="text-[#F03F24]">Projects</span>
          </h2>
        </div>
        <p className="max-w-xs font-[Outfit] text-sm text-[#EDE8E3]/50">
          A selection of Flutter packages and applications I&apos;ve designed and shipped.
        </p>
      </div>

      <div data-rows>
        {projects.map((project, index) => (
          <div data-row key={project.title}>
            <ProjectRow project={project} index={index} />
          </div>
        ))}
      </div>
    </section>
  )
}
