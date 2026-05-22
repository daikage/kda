import { useRef } from 'react'

export default function Button({ children, onClick, ariaLabel }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const dx = (mx - rect.width / 2) / 18
    const dy = (my - rect.height / 2) / 18
    el.style.setProperty('--tx', `${dx}px`)
    el.style.setProperty('--ty', `${dy}px`)
  }
  const reset = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--tx', `0px`)
    el.style.setProperty('--ty', `0px`)
  }

  return (
    <button
      ref={ref}
      className="kda-btn"
      onMouseMove={onMove}
      onMouseLeave={reset}
      onClick={onClick}
      aria-label={ariaLabel}
      type="button"
    >
      {children}
    </button>
  )
}
