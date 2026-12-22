/* =====================================================================
   DirectorWord — « Le mot du directeur » (data/company.js → director).
     full = false → extrait (accueil) avec lien vers la page À propos
     full = true  → message complet (page À propos)
   ===================================================================== */
import { Quote } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'
import { director } from '../../data/company'
import Media from '../common/Media'
import Button from '../common/Button'

export default function DirectorWord({ full = false }) {
  const ref = useReveal()
  const paragraphs = full ? director.message : director.message.slice(0, 1)

  return (
    <section ref={ref} className="bg-paper py-24 sm:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12">
        <div data-reveal="image" className="relative mx-auto w-full max-w-md lg:col-span-5">
          <Media
            src={director.photo}
            alt={director.name || 'Le directeur d’EMG Construction'}
            seed={7}
            className="aspect-[4/5]"
          />
          <div className="absolute -bottom-px left-0 bg-brand-500 px-5 py-4 text-white">
            <p className="font-wide text-sm font-semibold">{director.name || 'Le Directeur'}</p>
            <p className="text-xs text-brand-100">{director.role}</p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p data-reveal className="eyebrow text-brand-500">Le mot du directeur</p>
          <Quote data-reveal className="mt-8 size-10 text-brand-500" aria-hidden="true" />
          <blockquote data-reveal className="font-wide mt-4 text-2xl font-bold leading-snug sm:text-3xl">
            {director.quote}
          </blockquote>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 20)} data-reveal className="mt-6 leading-relaxed text-steel-500">{p}</p>
          ))}
          {!full && (
            <div data-reveal className="mt-10">
              <Button to="/a-propos" variant="dark">Lire le message complet</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
