import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, UserPlus, Zap } from 'lucide-react'

export default function Navbar({ children }){
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  return (
    <header className="nav-wrapper">
      <div className="nav-inner">
        <div className="brand">
          <Link to="/" className="brand-link"><Zap className="brand-icon" size={18}/>Revisão SPA</Link>
        </div>

        <button className={`nav-toggle ${open? 'active':''}`} onClick={()=>setOpen(v=>!v)} aria-label="Abrir menu">
          <span></span><span></span><span></span>
        </button>

        <nav className={`nav ${open? 'open':''}`} onClick={()=>setOpen(false)}>
          <Link to="/" className={loc.pathname === '/' ? 'active' : ''}><Home className="nav-icon" size={16}/> Home</Link>
          <Link to="/cadastro" className={loc.pathname === '/cadastro' ? 'active' : ''}><UserPlus className="nav-icon" size={16}/> Cadastro</Link>
        </nav>

        <div className="nav-actions">{children}</div>
      </div>
    </header>
  )
}
