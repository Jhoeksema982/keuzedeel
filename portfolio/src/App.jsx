// Leerdoel 1 — multi-theme via applyTheme() + CSS-variabelen op :root

import { useState, useEffect } from 'react'
import { applyTheme } from './tokens/themes'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work/Work'
import Skills from './components/Skills/Skills'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [activeSection, setActiveSection] = useState('Work')

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  function toggleTheme() {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh' }}>
      <Nav
        theme={theme}
        onToggle={toggleTheme}
        activeSection={activeSection}
        onNavClick={setActiveSection}
      />
      <main>
        <Hero />
        <Work />
        <Skills />
        <About />
        <Contact />
      </main>
    </div>
  )
}
