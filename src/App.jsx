import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navbar } from './components/layout/Navbar'
import { CursorTrail } from './components/effects/CursorTrail'
import { LetterGlitch } from './components/background/LetterGlitch'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { ProjectsRail } from './sections/ProjectsRail'
import { Skills } from './sections/Skills'
import { Contact } from './sections/Contact'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.utils
        .toArray('section[id]:not(#projects):not(#experience):not(#skills)')
        .forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 85%' },
            },
          )
        })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative">
      <CursorTrail />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <LetterGlitch className="h-full w-full opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_260px_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]" />
      </div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <ProjectsRail />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}

export default App
