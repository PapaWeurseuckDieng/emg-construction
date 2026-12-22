/* =====================================================================
   ExpertiseSection — les domaines d'expertise en cartes (3 par ligne).
   La dernière case invite à demander un devis.
   ===================================================================== */
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'
import { services } from '../../data/services'
import SectionHeading from '../common/SectionHeading'
import Media from '../common/Media'
import Icon from '../common/Icon'

export default function ExpertiseSection() {
  const ref = useReveal()

  return (
    <section ref={ref} className="bg-white py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading eyebrow="Nos expertises" title="Un seul interlocuteur, du gros œuvre aux finitions." />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal>
              <Link
                to={`/expertises#${s.slug}`}
                className="group flex h-full flex-col overflow-hidden border border-ink/10 bg-paper transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-xl hover:shadow-brand-900/10"
              >
                <div className="relative">
                  <Media
                    src={s.image}
                    alt={s.title}
                    seed={i + 11}
                    className="aspect-[16/10]"
                    imgClassName="transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                  <span className="absolute bottom-0 left-0 grid size-11 place-items-center bg-brand-500 text-white">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-wide text-lg font-bold transition-colors group-hover:text-brand-500">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-500">{s.summary}</p>
                  {s.credit && <p className="mt-4 text-[10px] text-steel-400">{s.credit}</p>}
                </div>
              </Link>
            </li>
          ))}

          {/* Case finale : devis */}
          <li data-reveal>
            <Link
              to="/contact"
              className="blueprint-grid group flex h-full min-h-64 flex-col justify-between bg-brand-900 p-6 text-white transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-900/20"
            >
              <p className="eyebrow text-brand-300">Votre projet</p>
              <div>
                <h3 className="font-wide text-2xl font-bold leading-tight">Un projet en tête ?</h3>
                <p className="mt-2 text-sm text-steel-300">Parlons-en : étude et devis adaptés à vos besoins.</p>
                <span className="mt-6 inline-flex items-center gap-2 bg-brand-500 px-4 py-2 text-[13px] font-semibold transition-colors group-hover:bg-brand-400">
                  Demander un devis <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}
