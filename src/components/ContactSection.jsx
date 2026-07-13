import { useEffect, useRef, useState } from 'react'

export default function ContactSection() {
  const sectionRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" ref={sectionRef} style={{
      padding: '8rem 3rem',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <p className="reveal" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#555', marginBottom: '1.5rem' }}>
          Začít projekt
        </p>

        <h2 className="reveal delay-1" style={{
          fontSize: 'clamp(2.5rem, 8vw, 6rem)',
          fontWeight: 900,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          color: '#f0ede8',
          marginBottom: '2.5rem',
        }}>
          Máte projekt<br />na mysli?
        </h2>

        <p className="reveal delay-2" style={{ color: '#555', maxWidth: '480px', margin: '0 auto 3.5rem', lineHeight: 1.8 }}>
          Jsme vždy otevření novým spolupracím. Řekněte nám o svém projektu a ozveme se do 24 hodin.
        </p>

        <div className="reveal delay-3">
          <a
            href="mailto:hello@voidstudio.com"
            data-hover
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1.25rem 2.5rem',
              borderRadius: '100px',
              background: hovered ? '#d4ff00' : 'transparent',
              border: '1px solid',
              borderColor: hovered ? '#d4ff00' : 'rgba(255,255,255,0.15)',
              color: hovered ? '#0c0c0c' : '#f0ede8',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1.1rem',
              letterSpacing: '-0.01em',
              transition: 'all 0.3s ease',
              boxShadow: hovered ? '0 0 60px rgba(212,255,0,0.2)' : 'none',
            }}
          >
            hello@voidstudio.com
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 16L16 4M16 4H8M16 4v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </a>
        </div>

        <div className="reveal delay-4" style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', color: '#333' }}>© 2026 VOID Studio. Všechna práva vyhrazena.</span>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {['Twitter', 'LinkedIn', 'Dribbble', 'GitHub'].map(s => (
              <a key={s} href={`https://${s.toLowerCase()}.com`} target="_blank" rel="noreferrer" data-hover style={{
                fontSize: '0.8rem', color: '#444', textDecoration: 'none',
                transition: 'color 0.2s', letterSpacing: '0.02em',
              }}
              onMouseEnter={e => e.target.style.color = '#d4ff00'}
              onMouseLeave={e => e.target.style.color = '#444'}
              >{s}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
