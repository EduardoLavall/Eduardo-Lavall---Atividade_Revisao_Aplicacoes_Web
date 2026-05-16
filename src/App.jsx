import React, { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import Cadastro from './pages/Cadastro'
import Cursor from './components/Cursor'

export default function App(){
  const location = useLocation()
  const [overlayActive, setOverlayActive] = useState(false)

  useEffect(() => {
    // trigger a subtle route overlay animation on navigation
    setOverlayActive(true)
    const t = setTimeout(() => setOverlayActive(false), 520)
    return () => clearTimeout(t)
  }, [location.pathname])

  return (
    <div className="app">
      <Navbar>
        <ThemeToggle />
      </Navbar>

      <div className={`route-overlay ${overlayActive ? 'active' : ''}`} aria-hidden="true" />

      <main className="page-container">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/cadastro" element={<Cadastro />} />
        </Routes>
      </main>

      <footer className="footer">© 2026 Eduardo Lavall — Aplicações Web — UFN</footer>

      <Cursor />
    </div>
  )
}
