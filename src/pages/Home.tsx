import React, { useState } from 'react'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { TechStack } from '../components/TechStack'
import { Projects } from '../components/Projects'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { Preloader } from '../components/Preloader'

export const Home: React.FC = () => {
  const [ready, setReady] = useState(false)

  return (
    <div className="relative w-full overflow-x-hidden bg-[#0a0a0b] text-[#EDE8E3]">
      <Preloader onComplete={() => setReady(true)} />
      <Navbar />

      <main>
        <Hero ready={ready} />
        <About />
        <Projects />
        <TechStack />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
