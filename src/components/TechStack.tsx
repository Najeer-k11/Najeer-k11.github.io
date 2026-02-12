import React, { useEffect, useRef, useState } from 'react'

interface TechItem {
  name: string
  icon: string
  color: string
}

const techStack: TechItem[] = [
  {
    name: 'Flutter',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
    color: '#02569B'
  },
  {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    color: '#3776AB'
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    color: '#61DAFB'
  },
  {
    name: 'C++',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    color: '#00599C'
  },
  {
    name: 'Java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    color: '#007396'
  }
]

export const TechStack: React.FC = () => {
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
      className='scroll-section relative min-h-screen w-screen flex flex-col justify-center items-center px-6 py-20 overflow-hidden bg-[#121212] z-10'
    >

      <div className='z-40 w-full max-w-6xl'>
        {/* Section Header */}
        <div className='text-center mb-16'>
          <h2
            className={`font-[ZenDots] text-4xl lg:text-5xl text-white mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            TECH <span className='text-[#F03F24]'>STACK</span>
          </h2>
          <p
            className={`font-[Outfit] text-lg opacity-70 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-70 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Technologies I excel at
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12'>
          {techStack.map((tech, index) => (
            <div
              key={tech.name}
              className={`tech-item group flex flex-col items-center gap-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              {/* Tech Logo Container */}
              <div
                className='relative w-24 h-24 lg:w-28 lg:h-28 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl 
                  flex items-center justify-center transition-all duration-500
                  hover:scale-110 hover:border-[#F03F24] hover:shadow-[0_0_30px_rgba(240,63,36,0.3)]
                  group-hover:rotate-6'
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className='w-14 h-14 lg:w-16 lg:h-16 object-contain transition-all duration-500
                    group-hover:scale-110'
                />
                
                {/* Glow Effect on Hover */}
                <div
                  className='absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'
                  style={{
                    background: `radial-gradient(circle at center, ${tech.color}15 0%, transparent 70%)`
                  }}
                ></div>
              </div>

              {/* Tech Name */}
              <h3 className='font-[Outfit] text-lg font-semibold text-white group-hover:text-[#F03F24] transition-colors duration-300'>
                {tech.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
