import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal, .reveal-scale').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} style={{ padding: '8rem 3rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
        {/* Left */}
        <div>
          <p className="reveal" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#555', marginBottom: '1rem' }}>
            O studiu
          </p>
          <h2 className="reveal delay-1" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, letterSpacing: '-0.04em', color: '#f0ede8', lineHeight: 1.1, marginBottom: '2rem' }}>
            Věříme, že design<br />by měl dělat víc<br />než jen vypadat dobře.
          </h2>
          <p className="reveal delay-2" style={{ color: '#555', lineHeight: 1.9, marginBottom: '1.5rem' }}>
            VOID Studio je malé, nezávislé kreativní studio založené v Praze. Spolupracujeme se startupy a progresivními firmami na vytváření digitálních zážitků, které konvertují, zapojují a inspirují.
          </p>
          <p className="reveal delay-3" style={{ color: '#444', lineHeight: 1.9, marginBottom: '2.5rem' }}>
            Jsme tým designérů, vývojářů a stratégů, kteří hluboce dbají na řemeslo. Každý projekt, který přijmeme, dostane naši plnou pozornost — průměr neděláme.
          </p>

          <div className="reveal delay-4" style={{ display: 'flex', gap: '1rem' }}>
            <a href="#contact" data-hover style={{
              padding: '0.875rem 1.75rem',
              background: '#d4ff00',
              color: '#0c0c0c',
              borderRadius: '100px',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.875rem',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >Spolupracujte s námi</a>
          </div>
        </div>

        {/* Right — decorative card */}
        <div className="reveal-scale delay-2">
          <div style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            aspectRatio: '4/5',
            background: 'linear-gradient(135deg, #111 0%, #1a1a2e 50%, #16213e 100%)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {/* Grid overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }} />

            {/* Center content */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '1rem',
            }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '20px',
                background: '#d4ff00',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.5rem',
              }}>⚡</div>
              <p style={{ color: '#888', fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Zal. 2020 · Praha
              </p>
            </div>

            {/* Corner badges */}
            <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem' }}>
              <div style={{
                padding: '0.4rem 0.875rem',
                borderRadius: '100px',
                background: 'rgba(212,255,0,0.1)',
                border: '1px solid rgba(212,255,0,0.2)',
                color: '#d4ff00',
                fontSize: '0.75rem',
                fontWeight: 600,
              }}>✦ Available</div>
            </div>

            <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', textAlign: 'right' }}>
              <div style={{ fontSize: '0.7rem', color: '#333', marginBottom: '0.25rem' }}>Hodnocení studia</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f0ede8' }}>5.0 ★</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}
