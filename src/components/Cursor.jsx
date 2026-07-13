import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })
  const hovering = useRef(false)
  const rafRef = useRef(null)

  useEffect(() => {
    const onMove = e => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }

    const onEnter = () => { hovering.current = true }
    const onLeave = () => { hovering.current = false }

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1
      ring.current.y += (pos.current.y - ring.current.y) * 0.1
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`
        ringRef.current.style.width = hovering.current ? '60px' : '36px'
        ringRef.current.style.height = hovering.current ? '60px' : '36px'
        ringRef.current.style.opacity = hovering.current ? '0.6' : '1'
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const shared = {
    position: 'fixed',
    pointerEvents: 'none',
    zIndex: 9999,
    borderRadius: '50%',
    top: 0,
    left: 0,
  }

  return (
    <>
      <div ref={dotRef} style={{
        ...shared,
        width: '6px',
        height: '6px',
        background: '#d4ff00',
        marginLeft: '-3px',
        marginTop: '-3px',
      }} />
      <div ref={ringRef} style={{
        ...shared,
        width: '36px',
        height: '36px',
        border: '1.5px solid #d4ff00',
        marginLeft: '-18px',
        marginTop: '-18px',
        transition: 'width 0.3s ease, height 0.3s ease, opacity 0.3s ease',
      }} />
    </>
  )
}
