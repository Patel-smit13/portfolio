import { useEffect, useState } from 'react'
import CommandPalette from './components/CommandPalette'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import TechMarquee from './components/TechMarquee'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-zinc-950 text-zinc-100">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero onOpenPalette={() => setPaletteOpen(true)} />
        <TechMarquee />
        <Projects
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <Experience />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={(project) => {
          setSelectedProject(project)
          document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />
    </div>
  )
}
