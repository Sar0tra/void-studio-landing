import { useEffect, useRef, useState } from 'react'

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  useEffect(() => {
    const fn = e => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [])

  return (
    <section id="hero" ref={heroRef} style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      padding: '0 3rem 5rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Big background number */}
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '-2rem',
        transform: `translateY(-50%) translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
        fontSize: 'clamp(200px, 30vw, 420px)',
        fontWeight: 900,
        color: 'rgba(255,255,255,0.025)',
        letterSpacing: '-0.05em',
        lineHeight: 1,
        userSelect: 'none',
        pointerEvents: 'none',
        transition: 'transform 0.1s ease-out',
      }}>
        ©
      </div>

      {/* Top label row */}
      <div style={{
        position: 'absolute',
        top: '7rem',
        left: '3rem',
        right: '3rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          animation: 'fadeIn 1s ease 0.5s both',
        }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#d4ff00', animation: 'blink 2s infinite' }} />
          <span style={{ fontSize: '0.75rem', color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Dostupní pro nové projekty — 2026
          </span>
        </div>
        <div style={{
          fontSize: '0.75rem', color: '#444',
          letterSpacing: '0.1em', textTransform: 'uppercase',
          animation: 'fadeIn 1s ease 0.7s both',
        }}>
          Praha, ČR / Remote
        </div>
      </div>

      {/* Main headline */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{
          fontSize: '0.8rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: '#d4ff00',
          marginBottom: '1.5rem',
          fontWeight: 500,
          animation: 'fadeSlideUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s both',
        }}>
          Kreativní Studio
        </p>

        <h1 style={{
          fontSize: 'clamp(3.5rem, 10vw, 9rem)',
          fontWeight: 900,
          lineHeight: 0.95,
          letterSpacing: '-0.04em',
          color: '#f0ede8',
          marginBottom: '3rem',
          animation: 'fadeSlideUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.35s both',
        }}>
          Tvoříme<br />
          digitální<br />
          <span style={{
            WebkitTextStroke: '2px #f0ede8',
            color: 'transparent',
          }}>zážitky.</span>
        </h1>

        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '2rem',
          animation: 'fadeSlideUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s both',
        }}>
          <p style={{
            maxWidth: '420px',
            color: '#666',
            fontSize: '1.05rem',
            lineHeight: 1.8,
            fontWeight: 400,
          }}>
            Butikové studio navrhující a budující odvážné digitální produkty pro ambiciózní značky po celém světě.
          </p>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <a href="#work" data-hover style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '1rem 1.75rem',
              background: '#d4ff00',
              color: '#0c0c0c',
              borderRadius: '100px',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.9rem',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(212,255,0,0.35)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              Naše práce
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M8 3l5 5-5 5" stroke="#0c0c0c" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>

            <a href="#about" data-hover style={{
              padding: '1rem 1.75rem',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#f0ede8',
              borderRadius: '100px',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '0.9rem',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'}
            >
              O nás
            </a>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: '3rem', right: '3rem',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
      }} />

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  )
}
