/* =====================================================================
   TiltCard — carte avec un léger effet 3D au survol de la souris :
   elle s'incline vers le pointeur, se soulève et reçoit un reflet.
   Inactif au toucher et si l'utilisateur réduit les animations.
   ===================================================================== */
import { useRef } from 'react'
import { prefersReducedMotion } from '../../utils/device'

export default function TiltCard({ children, max = 7, className = '' }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-6px)`
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }

  const onLeave = () => { ref.current.style.transform = '' }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative h-full transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:shadow-2xl hover:shadow-brand-900/15 ${className}`}
    >
      {children}
      {/* Reflet qui suit la souris */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,0.35), transparent 55%)' }}
      />
    </div>
  )
}
