/* =====================================================================
   IntroSection — présentation concise d'EMG Construction
   + engagements de l'entreprise, en cartes avec effet au survol.
   ===================================================================== */
import { useReveal } from '../../hooks/useReveal'
import { commitments, company } from '../../data/company'
import Icon from '../common/Icon'
import Button from '../common/Button'

export default function IntroSection() {
  const ref = useReveal()

  return (
    <section id="presentation" ref={ref} className="bg-paper py-24 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow text-brand-500">L'entreprise · BTP</p>
          <h2 data-reveal className="font-wide mt-5 text-3xl font-bold leading-[1.05] sm:text-5xl">
            Votre projet,<br /><span className="text-brand-500">notre engagement.</span>
          </h2>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p data-reveal className="text-xl leading-relaxed text-ink sm:text-2xl">
            {company.name} accompagne particuliers, professionnels, entreprises et institutions
            dans leurs projets de construction, de rénovation et d'aménagement.
          </p>
          <p data-reveal className="mt-6 leading-relaxed text-steel-500">{company.pitch}</p>
          <div data-reveal className="mt-8">
            <Button to="/a-propos" variant="dark">Découvrir l'entreprise</Button>
          </div>
        </div>
      </div>

      {/* Engagements */}
      <ul className="container-site mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {commitments.map((c, i) => (
          <li key={c.title} data-reveal className="last:col-span-2 lg:last:col-span-1">
            <div className="group relative flex h-full flex-col gap-5 overflow-hidden border border-ink/10 bg-white p-4 sm:p-6 transition-all duration-500 ease-out-expo hover:-translate-y-2 hover:border-brand-500 hover:bg-brand-500 hover:shadow-xl hover:shadow-brand-500/25">
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center bg-brand-50 sm:size-12 text-brand-500 transition-colors duration-500 group-hover:bg-white">
                  <Icon name={c.icon} className="size-6" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs text-steel-400 transition-colors duration-500 group-hover:text-white/70">0{i + 1}</span>
              </div>
              <div>
                <h3 className="font-wide text-base font-semibold leading-tight transition-colors duration-500 group-hover:text-white">{c.title}</h3>
                {c.text && <p className="mt-2 text-sm text-steel-500 transition-colors duration-500 group-hover:text-white/80">{c.text}</p>}
              </div>
              {/* Trait qui se déploie au survol */}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white/60 transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
