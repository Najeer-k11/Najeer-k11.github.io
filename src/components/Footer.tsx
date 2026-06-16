import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { scrollToSection } from '../hooks/useSmoothScroll'

export const Footer: React.FC = () => {
  return (
    <footer className="relative mt-28 w-full overflow-hidden border-t border-white/10 px-5 pb-10 pt-16 sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-10 pb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-[ZenDots] text-3xl leading-tight text-[#EDE8E3] sm:text-5xl">
              Venkata <span className="text-[#F03F24]">Najeer</span>
            </h3>
            <p className="mt-3 font-[Outfit] text-sm text-[#EDE8E3]/50">App Developer · UI Engineer</p>
          </div>

          <button
            onClick={() => scrollToSection('#top')}
            data-cursor="Top"
            className="group inline-flex items-center gap-2 self-start font-[Outfit] text-sm uppercase tracking-widest text-[#EDE8E3]/70 transition-colors hover:text-[#F03F24] sm:self-auto"
          >
            Back to top
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 font-[Outfit] text-xs text-[#EDE8E3]/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Venkata Najeer Kopparapu. All rights reserved.</span>
          <Link to="/privacy-policy" data-cursor="Read" className="transition-colors hover:text-[#EDE8E3]">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
