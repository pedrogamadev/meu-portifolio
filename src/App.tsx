import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp'
import { Ambient } from './components/layout/Ambient'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Stack } from './components/sections/Stack'
import { Projects } from './components/sections/Projects'
import { Experience } from './components/sections/Experience'
import { Contact } from './components/sections/Contact'
import { CasePage } from './pages/CasePage'
import { NotFound } from './pages/NotFound'
import { LanguageProvider } from './contexts/LanguageContext'

function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      // Pequeno atraso para garantir que a página carregou
      setTimeout(() => {
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    } else {
      window.scrollTo(0, 0)
    }
  }, [location])

  return (
    <main>
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Experience />
      <Contact />
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        {/* Animações de transformação respeitam prefers-reduced-motion do sistema. */}
        <MotionConfig reducedMotion="user">
          {/* isolate: a luz ambiente (-z-10) fica acima deste fundo e abaixo do conteúdo. */}
          <div className="isolate min-h-screen bg-background text-foreground font-serif selection:bg-primary/30 selection:text-white">
            <Ambient />
            <Header />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projeto/:id" element={<CasePage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </MotionConfig>
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App
