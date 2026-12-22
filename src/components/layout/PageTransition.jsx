/* =====================================================================
   PageTransition — transition "cinématique" entre les pages.
   À chaque changement d'URL : un rideau bleu marine couvre l'écran
   (le contenu change en dessous), puis se lève en dévoilant la page.
   Remonte aussi la page en haut à chaque navigation.
   ===================================================================== */
import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { gsap, ScrollTrigger } from '../../utils/gsap'
import { prefersReducedMotion } from '../../utils/device'

export default function PageTransition({ children }) {
  const { pathname } = useLocation()
  const curtain = useRef(null)
  const content = useRef(null)
  const first = useRef(true)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)

    // Pas de rideau au tout premier chargement, ni si animations réduites
    if (first.current || prefersReducedMotion()) {
      first.current = false
      return
    }

    const tl = gsap.timeline({ onComplete: () => ScrollTrigger.refresh() })
    tl.set(curtain.current, { yPercent: 0, autoAlpha: 1 })
      .to(curtain.current, { yPercent: -100, duration: 1.1, ease: 'expo.inOut', delay: 0.15 })
      .fromTo(content.current, { y: 60 }, { y: 0, duration: 1.2, ease: 'expo.out' }, '<0.2')
      .set(curtain.current, { autoAlpha: 0 })

    return () => tl.kill()
  }, [pathname])

  return (
    <>
      <div
        ref={curtain}
        aria-hidden="true"
        className="blueprint-grid pointer-events-none invisible fixed inset-0 z-[60] grid place-items-center bg-brand-900"
      >
        <span className="font-wide text-5xl font-black text-white/10 sm:text-7xl">EMG</span>
      </div>
      <div ref={content}>{children}</div>
    </>
  )
}
