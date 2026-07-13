import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = ['Práce', 'Služby', 'O nás', 'Kontakt']

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 500,
        padding: '1.5rem 3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'padding 0.4s ease, background 0.4s ease',
        ...(scrolled ? {
          padding: '1rem 3rem',
          background: 'rgba(12,12,12,0.9)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        } : {}),
      }}>
        <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            width: '28px', height: '28px', borderRadius: '6px',
            background: '#d4ff00',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2h4v4H2zM8 2h4v4H8zM2 8h4v4H2zM8 8h4v4H8z" fill="#0c0c0c"/>
            </svg>
          </span>
          <span style={{ fontSize: '1rem', fontWeight: 800, color: '#f0ede8', letterSpacing: '-0.03em' }}>VOID Studio</span>
        </a>

        <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }} className="nav-links">
          {links.map(l => (
            <li key={l}>
              <a href={`#${{ 'Práce': 'work', 'Služby': 'services', 'O nás': 'about', 'Kontakt': 'contact' }[l]}`} style={{
                color: '#888', fontSize: '0.85rem', fontWeight: 500,
                textDecoration: 'none', transition: 'color 0.2s',
                letterSpacing: '0.05em',
              }}
              onMouseEnter={e => e.target.style.color = '#f0ede8'}
              onMouseLeave={e => e.target.style.color = '#888'}
              >{l}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" style={{
          padding: '0.6rem 1.5rem',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '100px',
          color: '#f0ede8',
          fontSize: '0.85rem',
          fontWeight: 500,
          textDecoration: 'none',
          transition: 'all 0.2s',
          letterSpacing: '0.02em',
        }}
        className="nav-cta"
        onMouseEnter={e => { e.target.style.background = '#d4ff00'; e.target.style.color = '#0c0c0c'; e.target.style.borderColor = '#d4ff00' }}
        onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#f0ede8'; e.target.style.borderColor = 'rgba(255,255,255,0.15)' }}
        >Začít projekt</a>

        {/* Burger */}
        <button className="burger" onClick={() => setMenuOpen(o => !o)} style={{
          display: 'none', background: 'none', border: 'none',
          flexDirection: 'column', gap: '5px', padding: '4px',
        }}>
          <span style={{ display: 'block', width: '22px', height: '1.5px', background: '#f0ede8' }} />
          <span style={{ display: 'block', width: '16px', height: '1.5px', background: '#f0ede8' }} />
        </button>
      </nav>

      {menuOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: '#0c0c0c', zIndex: 490,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '2.5rem',
        }}>
          <button onClick={() => setMenuOpen(false)} style={{
            position: 'absolute', top: '1.5rem', right: '2rem',
            background: 'none', border: 'none', color: '#f0ede8',
            fontSize: '1.5rem',
          }}>✕</button>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '3rem', fontWeight: 800, color: '#f0ede8',
                textDecoration: 'none', letterSpacing: '-0.03em',
              }}>{l}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none !important; }
          .burger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
