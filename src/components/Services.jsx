import { useEffect, useRef, useState } from 'react'

const services = [
  {
    num: '01',
    title: 'Brand & Identita',
    desc: 'Budujeme vizuální identity, které komunikují vaši vizi a odlišují vás na přeplněných trzích — od logosystémů po kompletní brand manuály.',
    tools: ['Figma', 'Illustrator', 'Framer'],
  },
  {
    num: '02',
    title: 'Web Design & Vývoj',
    desc: 'Vysoce výkonné weby a webové aplikace postavené na moderních technologiích. Každá interakce, animace a milisekunda načítání jsou pro nás důležité.',
    tools: ['React', 'Next.js', 'Webflow'],
  },
  {
    num: '03',
    title: 'Motion & 3D',
    desc: 'Filmový motion design a 3D vizuály, které udělají z vaší značky nezapomenutelný zážitek. Od mikrointerakcí po celokapaňové animace.',
    tools: ['After Effects', 'Blender', 'Three.js'],
  },
  {
    num: '04',
    title: 'Strategie & UX',
    desc: 'Uživatelský výzkum, informační architektura a produktová strategie. Pomáháme vám pochopit vaše uživatele a budovat produkty, které skutečně chtějí.',
    tools: ['Výzkum', 'Prototypování', 'Analytika'],
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} style={{
      padding: '8rem 3rem',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      background: 'rgba(255,255,255,0.01)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', marginBottom: '5rem', alignItems: 'end' }}>
          <div>
            <p className="reveal" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#555', marginBottom: '1rem' }}>
              Co děláme
            </p>
            <h2 className="reveal delay-1" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, letterSpacing: '-0.04em', color: '#f0ede8', lineHeight: 1.05 }}>
              Služby stvořené<br />pro odvážné značky
            </h2>
          </div>
          <p className="reveal delay-2" style={{ color: '#555', lineHeight: 1.8, fontSize: '1rem', alignSelf: 'end' }}>
            Spolupracujeme se startupy i zavedenými firmami na tvorbě digitálních zážitků, které přinášejí výsledky. Žádné šablony, žádné zkratky — jen skvělá práce.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5px' }}>
          {services.map((s, i) => <ServiceCard key={s.num} service={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        padding: '2.5rem 2rem',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px',
        background: hovered ? 'rgba(212,255,0,0.04)' : 'rgba(255,255,255,0.02)',
        borderColor: hovered ? 'rgba(212,255,0,0.2)' : 'rgba(255,255,255,0.06)',
        transition: 'all 0.35s ease',
        height: '100%',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.7rem', color: '#333', fontWeight: 600, letterSpacing: '0.1em' }}>{service.num}</span>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            border: `1px solid ${hovered ? '#d4ff00' : 'rgba(255,255,255,0.1)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s',
            background: hovered ? 'rgba(212,255,0,0.1)' : 'transparent',
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12L12 2M12 2H5M12 2v7" stroke={hovered ? '#d4ff00' : '#444'} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        <h3 style={{
          fontSize: '1.2rem', fontWeight: 800, color: hovered ? '#f0ede8' : '#ccc',
          marginBottom: '0.875rem', letterSpacing: '-0.02em',
          transition: 'color 0.3s',
        }}>{service.title}</h3>

        <p style={{ color: '#444', fontSize: '0.875rem', lineHeight: 1.75, marginBottom: '1.75rem' }}>
          {service.desc}
        </p>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {service.tools.map(t => (
            <span key={t} style={{
              padding: '0.2rem 0.6rem',
              borderRadius: '4px',
              fontSize: '0.7rem',
              fontWeight: 600,
              background: 'rgba(255,255,255,0.04)',
              color: '#333',
              letterSpacing: '0.05em',
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
