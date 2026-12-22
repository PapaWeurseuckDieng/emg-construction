/* =====================================================================
   useReveal — anime l'apparition des éléments au défilement.

   Utilisation : const ref = useReveal()  puis <section ref={ref}>
   Dans la section, ajouter sur les éléments à révéler :
     data-reveal            → fondu + légère montée
     data-reveal="image"    → révélation de l'image par un rideau (clip-path)
     data-reveal="line"     → trait qui se dessine de gauche à droite
   ===================================================================== */
import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../utils/gsap'
import { prefersReducedMotion } from '../utils/device'

export function useReveal() {
  const scope = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return // pas d'animation : tout reste visible

      const batchOpts = { start: 'top 88%', once: true }

      // 1. Fondu + montée, groupés pour un léger décalage entre éléments.
      //    (en JSX, <div data-reveal> produit data-reveal="true")
      const fades = scope.current.querySelectorAll(
        '[data-reveal]:not([data-reveal="image"]):not([data-reveal="line"])',
      )
      gsap.set(fades, { autoAlpha: 0, y: 40 })
      ScrollTrigger.batch(fades, {
        ...batchOpts,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.08 }),
      })

      // 2. Images : rideau qui se lève + léger dézoom
      scope.current.querySelectorAll('[data-reveal="image"]').forEach((el) => {
        const media = el.querySelector('img, svg, video')
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, ...batchOpts },
          },
        )
        if (media) {
          gsap.fromTo(media, { scale: 1.25 }, {
            scale: 1, duration: 1.8, ease: 'expo.out',
            scrollTrigger: { trigger: el, ...batchOpts },
          })
        }
      })

      // 3. Traits horizontaux
      scope.current.querySelectorAll('[data-reveal="line"]').forEach((el) => {
        gsap.fromTo(el, { scaleX: 0, transformOrigin: 'left center' }, {
          scaleX: 1, duration: 1.4,
          scrollTrigger: { trigger: el, ...batchOpts },
        })
      })
    },
    { scope },
  )

  return scope
}
