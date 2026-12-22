/* =====================================================================
   PageHeader — en-tête sombre des pages intérieures (hors accueil).
   ===================================================================== */
import { useRef } from 'react'
import { gsap, useGSAP } from '../../utils/gsap'
import { prefersReducedMotion } from '../../utils/device'

export default function PageHeader({ eyebrow, title, intro }) {
  const root = useRef(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.from('[data-ph]', { yPercent: 100, autoAlpha: 0, stagger: 0.1, duration: 1.3, delay: 0.5 })
  }, { scope: root })

  return (
    <header ref={root} className="blueprint-grid relative overflow-hidden bg-brand-900 pb-20 pt-40 text-white sm:pb-28 sm:pt-48">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-brand-900" />
      <div className="container-site relative">
        {eyebrow && <p data-ph className="eyebrow text-brand-300">{eyebrow}</p>}
        <h1 data-ph className="font-wide mt-6 max-w-4xl text-4xl font-extrabold leading-[1] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p data-ph className="mt-8 max-w-xl text-lg text-steel-300">{intro}</p>}
      </div>
    </header>
  )
}
