/* =====================================================================
   KeyFigures — chiffres clés (data/company.js → keyFigures).
   - les compteurs défilent de 0 à la valeur quand la section apparaît
   - un chiffre sans valeur (null) n'est jamais inventé :
       · en production il est masqué (et la section aussi si tout est vide)
       · en développement un repère "À renseigner" rappelle de le compléter
   ===================================================================== */
import { useRef } from 'react'
import { keyFigures } from '../../data/company'
import { gsap, useGSAP } from '../../utils/gsap'
import { prefersReducedMotion } from '../../utils/device'

export default function KeyFigures() {
  const root = useRef(null)
  const isDev = import.meta.env.DEV
  const figures = keyFigures.filter((f) => f.value !== null || isDev)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    root.current?.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count)
      const counter = { v: 0 }
      gsap.to(counter, {
        v: target,
        duration: 2.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => { el.textContent = Math.round(counter.v).toLocaleString('fr-FR') },
      })
    })
  }, { scope: root })

  if (figures.length === 0) return null

  return (
    <section ref={root} className="blueprint-grid border-y border-white/10 bg-brand-800 text-white">
      <div className="container-site grid grid-cols-2 lg:grid-cols-4">
        {figures.map((f, i) => (
          <div key={f.label} className={`flex flex-col gap-3 py-14 ${i % 2 ? 'pl-6 border-l border-white/10' : ''} ${i > 0 ? 'lg:border-l lg:border-white/10 lg:pl-10' : ''}`}>
            {f.value !== null ? (
              <p className="font-wide text-5xl font-extrabold sm:text-6xl">
                <span data-count={f.value}>{f.value.toLocaleString('fr-FR')}</span>
                <span className="text-brand-400">{f.suffix}</span>
              </p>
            ) : (
              <p className="font-wide text-5xl font-extrabold text-white/20 sm:text-6xl" title="Valeur à renseigner dans src/data/company.js">
                —<span className="ml-3 align-middle text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-brand-300">À renseigner</span>
              </p>
            )}
            <p className="text-sm text-steel-300">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
