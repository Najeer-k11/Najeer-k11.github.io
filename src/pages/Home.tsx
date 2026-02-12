import React from 'react'
import { FadeInText } from '../effects/FadeinText'
import { VoronoiBackground } from '../effects/VoronoiBackground'
import { TechStack } from '../components/TechStack'
import { Projects } from '../components/Projects'
import { Contact } from '../components/Contact'
// import { CursorGlow } from '../effects/GlowCursor'

export const Home: React.FC = () => {
  return (
    <div className='relative w-full min-h-screen text-white'>
      {/* Hero Section - Landing Page */}
      <div className='scroll-section relative w-screen h-screen flex justify-center items-center overflow-hidden z-10'>
        {/* <CursorGlow /> */}
        <VoronoiBackground />

        <div className='z-40 flex flex-col text-center'>
          <FadeInText
            text="I'M"
            className='font-[ZenDots] opacity-60 text-xl lg:text-5xl'
          />
          <div className='flex flex-row gap-2 justify-center'>
            <FadeInText
              text='VENKATA'
              className='font-[ZenDots] text-3xl lg:text-6xl text-white'
            />
            <FadeInText
              text='NAJEER'
              className='font-[ZenDots] text-3xl lg:text-6xl text-[#F03F24]'
            />
          </div>
          <FadeInText
            text='KOPPARAPU'
            className='font-[ZenDots] text-3xl lg:text-6xl mt-2'
          />

          <div
            className='
  z-40 mt-6 text-sm lg:text-xl font-[Outfit] opacity-70 
  transition-all duration-300 hover:tracking-widest
'
          >
            APP DEVELOPER • UI ENGINEER
          </div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <TechStack />

      {/* Projects Section */}
      <Projects />

      {/* Contact Section */}
      <Contact />
    </div>
  )
}
