/* =====================================================================
   HighlightVideo — vidéo mise en avant (data/company.js → highlightVideo).
   Utilisée sur l'accueil et la page À propos.
   ===================================================================== */
import { useReveal } from '../../hooks/useReveal'
import { highlightVideo as v } from '../../data/company'
import VideoPlayer from '../common/VideoPlayer'

export default function HighlightVideo() {
  const ref = useReveal()
  if (!v?.src) return null

  return (
    <section ref={ref} className="blueprint-grid relative overflow-hidden bg-brand-900 py-24 text-white sm:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow text-brand-300">{v.eyebrow}</p>
          <h2 data-reveal className="font-wide mt-5 text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl">{v.title}</h2>
          <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed text-steel-300">{v.text}</p>
        </div>
        <div data-reveal className="mx-auto w-full max-w-sm lg:col-span-5 lg:col-start-8">
          <VideoPlayer src={v.src} poster={v.poster} title={v.title} className="aspect-[9/16] shadow-2xl ring-1 ring-white/10" />
        </div>
      </div>
    </section>
  )
}
