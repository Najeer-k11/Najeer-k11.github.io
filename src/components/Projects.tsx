import React, { useEffect, useRef, useState } from 'react'
import { ExternalLink, Github, Package } from 'lucide-react'

interface Project {
  title: string
  description: string
  tags: string[]
  link: string
  type: 'package' | 'app'
  stats?: {
    downloads?: string
    stars?: string
  }
}

const projects: Project[] = [
  {
    title: 'accordion_mnml',
    description: 'A minimal Accordion widget with smooth opening animations. Platform Independent UI Package for Flutter.',
    tags: ['Flutter', 'UI Package', 'Dart', 'Animation'],
    link: 'https://pub.dev/packages/accordion_mnml',
    type: 'package',
    stats: {
      downloads: '140+',
    }
  },
  {
    title: 'flutter_image_grids',
    description: 'Stylish Image Grids with interactive image viewer. Platform Independent UI package for creating beautiful image layouts.',
    tags: ['Flutter', 'UI Package', 'Dart', 'Images'],
    link: 'https://pub.dev/packages/flutter_image_grids',
    type: 'package',
    stats: {
      downloads: '160+',
    }
  },
  {
    title: 'AnimeCrunch',
    description: 'A Flutter-based anime info application with modern UI and smooth user experience.',
    tags: ['Flutter', 'Mobile App', 'Dart', 'Anime'],
    link: 'https://github.com/Najeer-k11/AnimeApp',
    type: 'app',
  }
]

export const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={sectionRef}
      className='scroll-section relative min-h-screen w-screen flex flex-col justify-center items-center px-6 py-20 overflow-hidden z-10'
    >

      <div className='z-40 w-full max-w-6xl'>
        {/* Section Header */}
        <div className='text-center mb-16'>
          <h2
            className={`font-[ZenDots] text-4xl lg:text-5xl text-white mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            FEATURED <span className='text-[#F03F24]'>PROJECTS</span>
          </h2>
          <p
            className={`font-[Outfit] text-lg opacity-70 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-70 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Flutter packages and applications I've built
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`project-card group relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 
                transition-all duration-700 hover:border-[#F03F24] hover:scale-105 hover:shadow-[0_0_30px_rgba(240,63,36,0.3)]
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              {/* Project Icon */}
              <div className='mb-4 flex items-center justify-between'>
                <div className='w-12 h-12 bg-[#F03F24] bg-opacity-10 rounded-lg flex items-center justify-center'>
                  {project.type === 'package' ? (
                    <Package className='text-white' size={24} />
                  ) : (
                    <Github className='text-white' size={24} />
                  )}
                </div>
                {project.stats && (
                  <div className='text-xs font-[Outfit] opacity-60'>
                    {project.stats.downloads && (
                      <span>{project.stats.downloads} downloads</span>
                    )}
                    {project.stats.stars && (
                      <span>⭐ {project.stats.stars}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Project Title */}
              <h3 className='font-[ZenDots] text-xl text-white mb-3'>
                {project.title}
              </h3>

              {/* Project Description */}
              <p className='font-[Outfit] text-sm opacity-70 mb-4 leading-relaxed'>
                {project.description}
              </p>

              {/* Tags */}
              <div className='flex flex-wrap gap-2 mb-4'>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className='px-3 py-1 bg-[#F03F24] bg-opacity-10 text-white text-xs font-[Outfit] rounded-full'
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href={project.link}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 font-[Outfit] text-sm text-[#F03F24] 
                  hover:gap-3 transition-all duration-300'
              >
                View Project
                <ExternalLink size={16} />
              </a>

              {/* Hover Glow Effect */}
              <div className='absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'>
                <div className='absolute inset-0 rounded-lg bg-gradient-to-br from-[#F03F24] to-transparent opacity-5'></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
