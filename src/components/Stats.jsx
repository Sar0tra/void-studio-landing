import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 48, suffix: '+', label: 'Dokončených projektů' },
  { value: 6, suffix: ' let', label: 'V oboru' },
  { value: 98, suffix: '%', label: 'Spokojenost klientů' },
  { value: 12, suffix: '', label: 'Ocenění a uznání' },
]

function useCountUp(target, started) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) return
    let start = 0
    const duration = 1800
    const step = timestamp => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 4)
      setCount(Math.round(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target])

  return count
}

function StatItem({ stat, index, started }) {
  const count = useCountUp(stat.value, started)

  return (
    <div className="reveal" style={{ transitionDelay: `${index * 0.12}s`, textAlign: 'center' }}>
      <div style={{
        fontSize: 'clamp(3rem, 7vw, 6rem)',
        fontWeight: 900,
        letterSpacing: '-0.04em',
        lineHeight: 1,
        marginBottom: '0.75rem',
        color: '#f0ede8',
      }}>
        {count}{stat.suffix}
      </div>
      <p style={{ fontSize: '0.85rem', color: '#555', fontWeight: 500, letterSpacing: '0.05em' }}>
        {stat.label}
      </p>
    </div>
  )
}

export default function Stats() {
  const sectionRef = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          setStarted(true)
        }
      }),
      { threshold: 0.3 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} style={{
      padding: '7rem 3rem',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '3rem',
        maxWidth: '1000px',
        margin: '0 auto',
      }}>
        {stats.map((s, i) => <StatItem key={s.label} stat={s} index={i} started={started} />)}
      </div>
    </section>
  )
}
