/* =====================================================================
   Page À propos — histoire, mission & vision, engagements, méthode,
   mot du directeur, vidéo mise en avant.
   Textes modifiables dans src/data/company.js (about, director).
   ===================================================================== */
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Media from '../components/common/Media'
import Icon from '../components/common/Icon'
import TiltCard from '../components/common/TiltCard'
import SectionHeading from '../components/common/SectionHeading'
import DirectorWord from '../components/home/DirectorWord'
import HighlightVideo from '../components/home/HighlightVideo'
import { useReveal } from '../hooks/useReveal'
import { about, commitments, company } from '../data/company'

export default function About() {
  const ref = useReveal()

  return (
    <>
      <Seo title="À propos" description="EMG Construction, entreprise de BTP à Dakar forte de plus de 10 ans d’expertise : présentation, vision, engagements, méthode de travail et mot du directeur." />
      <PageHeader eyebrow="À propos" title="Une entreprise bâtie sur la confiance." intro={company.slogan} />

      <div ref={ref}>
        {/* Histoire */}
        <section className="bg-paper py-24 sm:py-32">
          <div className="container-site grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p data-reveal className="eyebrow text-brand-500">Présentation de l'entreprise</p>
              <h2 data-reveal className="font-wide mt-5 text-3xl font-bold leading-[1.05] sm:text-5xl">
                Bâtiment & travaux publics<span className="text-brand-500">.</span>
              </h2>
              {about.story.map((p) => (
                <p key={p.slice(0, 20)} data-reveal className="mt-6 text-lg leading-relaxed text-steel-500">{p}</p>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:col-start-8">
              <div data-reveal="image" className="mt-12">
                <Media src="/images/projets/immeuble-r4-pierre-blanc/01.jpg" alt="Immeuble livré par EMG Construction" className="aspect-[3/5]" />
              </div>
              <div data-reveal="image">
                <Media src="/images/projets/mosquee-decor-staff/01.jpg" alt="Finitions en staff dans une mosquée" className="aspect-[3/5]" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & vision */}
        <section className="bg-brand-900 py-24 text-white sm:py-32">
          <div className="container-site grid gap-10 md:grid-cols-2 md:gap-12">
            {[['Notre ambition', about.mission], ['Notre vision', about.vision]].map(([t, v]) => (
              <div key={t} data-reveal className="border-t border-white/15 pt-8">
                <p className="eyebrow text-brand-300">{t}</p>
                <p className="font-wide mt-6 text-xl font-semibold leading-snug sm:text-2xl lg:text-3xl">{v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Engagements — cartes avec effet 3D au survol */}
        <section className="bg-paper py-24 sm:py-28">
          <div className="container-site">
            <SectionHeading eyebrow="Notre engagement" title={company.accroche} />
            <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
              {commitments.map((v, i) => (
                <li key={v.title} data-reveal className="last:col-span-2 lg:last:col-span-1">
                  <TiltCard className="border border-ink/10 bg-white">
                    <div className="flex h-full flex-col p-4 sm:p-6">
                      <div className="flex items-start justify-between">
                        <span className="grid size-12 place-items-center bg-brand-50 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                          <Icon name={v.icon} className="size-6" strokeWidth={1.6} />
                        </span>
                        <span className="font-mono text-xs text-steel-400">0{i + 1}</span>
                      </div>
                      <h3 className="font-wide mt-6 text-base font-semibold leading-tight">{v.title}</h3>
                      <p className="mt-2 text-sm text-steel-500">{v.text}</p>
                    </div>
                  </TiltCard>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Méthode — cartes illustrées avec effet 3D au survol */}
        <section className="bg-white py-24 sm:py-28">
          <div className="container-site">
            <SectionHeading eyebrow="Notre méthode" title="Du premier plan à la remise des clés." />
            <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {about.process.map((s, i) => (
                <li key={s.title} data-reveal>
                  <TiltCard className="overflow-hidden border border-ink/10 bg-paper">
                    <div className="relative">
                      <Media src={s.image} alt={s.title} seed={i + 21} className="aspect-[4/3]"
                        imgClassName="transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                      <span className="font-wide absolute left-0 top-0 bg-brand-500 px-3 py-2 text-sm font-bold text-white">0{i + 1}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-wide text-base font-semibold">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-steel-500">{s.text}</p>
                    </div>
                  </TiltCard>
                </li>
              ))}
            </ol>
          </div>
        </section>

      </div>

      <DirectorWord full />
      <HighlightVideo />
    </>
  )
}
