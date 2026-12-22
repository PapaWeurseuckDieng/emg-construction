/* =====================================================================
   Page Expertises — détail des domaines d'intervention.
   Contenu modifiable dans src/data/services.js.
   ===================================================================== */
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { Check } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Media from '../components/common/Media'
import Icon from '../components/common/Icon'
import Button from '../components/common/Button'
import { useReveal } from '../hooks/useReveal'
import { services } from '../data/services'

export default function Services() {
  const ref = useReveal()
  const { hash } = useLocation()

  // Lien direct vers une expertise (/expertises#finitions) : on y descend
  // une fois la transition de page terminée.
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 900)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <Seo title="Nos expertises" description="Construction de bâtiments, études et plans 3D, rénovation, finitions, revêtements et décoration : les expertises d’EMG Construction à Dakar." />
      <PageHeader eyebrow="Expertises" title="Du gros œuvre aux finitions." intro="Construction, rénovation, finitions, suivi et conseils : un seul interlocuteur pour tout votre projet." />

      <div ref={ref} className="bg-paper">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-24 py-20 sm:py-28">
            <div className="container-site grid items-center gap-12 lg:grid-cols-12">
              <div data-reveal="image" className={`lg:col-span-6 ${i % 2 ? 'lg:order-2 lg:col-start-7' : ''}`}>
                {s.imageFit === 'contain' ? (
                  // Image affichée en entier, dans ses proportions d'origine
                  <Media src={s.image} alt={s.title} seed={i + 11} className="mx-auto max-w-md" />
                ) : (
                  <Media src={s.image} alt={s.title} seed={i + 11} className="aspect-[4/3]" />
                )}
                {s.credit && <p className="mt-2 text-right text-[11px] text-steel-400">{s.credit}</p>}
              </div>
              <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : 'lg:col-start-8'}`}>
                <div data-reveal className="flex items-center gap-4">
                  <span className="font-mono text-sm text-brand-500">0{i + 1}</span>
                  <Icon name={s.icon} className="size-6 text-brand-500" />
                </div>
                <h2 data-reveal className="font-wide mt-5 text-3xl font-bold sm:text-5xl">{s.title}</h2>
                <p data-reveal className="mt-6 text-lg leading-relaxed text-steel-500">{s.description}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.details?.map((d) => (
                    <li key={d} data-reveal className="flex items-start gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div data-reveal className="mt-10">
                  <Button to="/contact" variant="dark">Demander un devis</Button>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
