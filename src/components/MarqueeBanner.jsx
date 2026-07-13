export default function MarqueeBanner() {
  const items = ['Vizuální identita', 'Web Design', 'Motion', 'Vývoj', 'Strategie', 'UX Výzkum', 'Kreativní vedení', '3D & Vizuály']

  return (
    <div style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '1.25rem 0',
      overflow: 'hidden',
      background: 'rgba(255,255,255,0.01)',
    }}>
      <div style={{ display: 'flex', animation: 'marquee 18s linear infinite', width: 'max-content' }}>
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} style={{
            display: 'flex', alignItems: 'center', gap: '1.5rem',
            padding: '0 2rem',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: i % 2 === 0 ? '#f0ede8' : '#444',
            whiteSpace: 'nowrap',
          }}>
            {item}
            <span style={{ color: '#d4ff00', fontSize: '1rem' }}>✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  )
}
