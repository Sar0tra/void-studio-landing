import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    num: '01',
    title: 'Luminary',
    category: 'Vizuální identita / Web',
    year: '2025',
    bg: 'linear-gradient(135deg, #1a0533 0%, #6b21a8 100%)',
    accent: '#c084fc',
    tags: ['Branding', 'Next.js', 'Motion'],
  },
  {
    num: '02',
    title: 'Flux Finance',
    category: 'Webová aplikace / Dashboard',
    year: '2025',
    bg: 'linear-gradient(135deg, #0a1628 0%, #1e3a5f 100%)',
    accent: '#38bdf8',
    tags: ['SaaS', 'React', 'Dataviz'],
  },
  {
    num: '03',
    title: 'Terrain',
    category: 'E-commerce / 3D',
    year: '2024',
    bg: 'linear-gradient(135deg, #0f1a0a 0%, #166534 100%)',
    accent: '#86efac',
    tags: ['Shopify', 'Three.js', 'WebGL'],
  },
  {
    num: '04',
    title: 'Ember Studio',
    category: 'Web agentury',
    year: '2024',
    bg: 'linear-gradient(135deg, #1c0a00 0%, #9a3412 100%)',
    accent: '#fb923c',
    tags: ['Design', 'GSAP', 'CMS'],
  },
]

export default function Work() {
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
    <section id="work" ref={sectionRef} style={{ padding: '8rem 3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p className="reveal" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#555', marginBottom: '1rem' }}>
            Vybrané projekty
          </p>
          <h2 className="reveal delay-1" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, letterSpacing: '-0.04em', color: '#f0ede8', lineHeight: 1 }}>
            Nedávné projekty
          </h2>
        </div>
        <a href="#contact" className="reveal delay-2" data-hover style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          fontSize: '0.85rem', fontWeight: 600, color: '#d4ff00',
          textDecoration: 'none', letterSpacing: '0.02em',
        }}>
          Zobrazit vše →
        </a>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5px' }}>
        {projects.map((p, i) => (
          <ProjectRow key={p.num} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

function ProjectRow({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const rowRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    if (rowRef.current) observer.observe(rowRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rowRef}
      className="reveal"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        data-hover
        style={{
          display: 'grid',
          gridTemplateColumns: '80px 1fr auto auto',
          alignItems: 'center',
          gap: '2rem',
          padding: '2rem 0',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          cursor: 'none',
          transition: 'padding 0.3s ease',
          ...(hovered ? { paddingLeft: '1.5rem', paddingRight: '1.5rem' } : {}),
          position: 'relative',
          overflow: 'hidden',
          borderRadius: hovered ? '12px' : '0',
        }}
      >
        {/* Hover bg */}
        <div style={{
          position: 'absolute', inset: 0,
          background: project.bg,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
          borderRadius: '12px',
        }} />

        <span style={{
          position: 'relative',
          fontSize: '0.75rem', color: hovered ? 'rgba(255,255,255,0.4)' : '#333',
          fontWeight: 500, letterSpacing: '0.05em', transition: 'color 0.3s',
        }}>{project.num}</span>

        <div style={{ position: 'relative' }}>
          <h3 style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: hovered ? '#fff' : '#f0ede8',
            transition: 'color 0.3s',
            lineHeight: 1.1,
          }}>{project.title}</h3>
          <p style={{ fontSize: '0.85rem', color: hovered ? 'rgba(255,255,255,0.55)' : '#444', transition: 'color 0.3s', marginTop: '0.25rem' }}>
            {project.category}
          </p>
        </div>

        <div style={{ position: 'relative', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }} className="proj-tags">
          {project.tags.map(tag => (
            <span key={tag} style={{
              padding: '0.25rem 0.75rem',
              borderRadius: '100px',
              fontSize: '0.75rem',
              fontWeight: 500,
              background: hovered ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
              color: hovered ? '#fff' : '#555',
              border: `1px solid ${hovered ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'}`,
              transition: 'all 0.3s',
            }}>{tag}</span>
          ))}
        </div>

        <div style={{
          position: 'relative',
          width: '44px', height: '44px',
          borderRadius: '50%',
          border: `1px solid ${hovered ? project.accent : 'rgba(255,255,255,0.1)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s',
          background: hovered ? project.accent : 'transparent',
          flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 13L13 3M13 3H6M13 3v7" stroke={hovered ? '#0c0c0c' : '#555'} strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </div>
  )
}
