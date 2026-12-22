/* =====================================================================
   CinemaView — portfolio « cinématique ».
   Chaque projet est une scène plein écran collée en haut de l'écran
   (sticky) : la scène suivante glisse par-dessus la précédente, comme
   un plan de cinéma. Trois chapitres : réalisés, en cours, perspectives.

   Les photos sont affichées en entier (object-contain) à leur taille
   d'origine, sur un fond flou tiré de la même image : pas de recadrage
   brutal des photos verticales, pas d'agrandissement qui les dégrade.
   ===================================================================== */
import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Play } from 'lucide-react'
import { gsap, useGSAP } from '../../utils/gsap'
import { prefersReducedMotion } from '../../utils/device'
import { projects, PROJECT_STATUS } from '../../data/projects'

const CHAPTERS = [
  { status: 'completed', text: 'Des ouvrages livrés, construits pour durer.' },
  { status: 'ongoing', text: 'Nos chantiers actifs, du gros œuvre aux finitions.' },
  { status: 'upcoming', text: 'Les bâtiments de demain, déjà modélisés en 3D.' },
]

const STATUS_STYLE = {
  completed: 'bg-white text-ink',
  ongoing: 'bg-brand-500 text-white',
  upcoming: 'border border-white/50 text-white',
}

function useSceneMotion() {
  const ref = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const el = ref.current
    const enter = { trigger: el, start: 'top bottom', end: 'top top', scrub: true }
    const bg = el.querySelector('[data-bg]')
    const pic = el.querySelector('[data-pic]')
    if (bg) gsap.fromTo(bg, { scale: 1.35 }, { scale: 1.1, ease: 'none', scrollTrigger: enter })
    if (pic) gsap.fromTo(pic, { yPercent: 18, scale: 0.9 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: enter })
    gsap.from(el.querySelectorAll('[data-txt]'), {
      autoAlpha: 0, y: 50, stagger: 0.08, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 40%', toggleActions: 'play none none reverse' },
    })
  }, { scope: ref })
  return ref
}

function ChapterCard({ index, status, text, count }) {
  const ref = useSceneMotion()
  return (
    <section ref={ref} id={`chapitre-${status}`} className="blueprint-grid sticky top-0 mb-[40svh] grid h-svh min-h-[560px] place-items-center bg-brand-900 text-center text-white">
      <div className="px-6">
        <p data-txt className="font-mono text-sm tracking-[0.3em] text-brand-300">CHAPITRE 0{index + 1}</p>
        <h2 data-txt className="font-wide mt-6 text-5xl font-extrabold sm:text-7xl lg:text-8xl">{PROJECT_STATUS[status].plural}</h2>
        <p data-txt className="mx-auto mt-6 max-w-md text-lg text-steel-300">{text}</p>
        <p data-txt className="mt-10 text-xs uppercase tracking-[0.25em] text-steel-400">{count} projet{count > 1 ? 's' : ''}</p>
      </div>
    </section>
  )
}

function ProjectScene({ project, number, total }) {
  const ref = useSceneMotion()
  const video = project.videos?.[0]

  return (
    <section ref={ref} className="sticky top-0 mb-[60svh] h-svh min-h-[560px] overflow-hidden bg-brand-900 text-white">
      {/* Fond : même image, floutée et assombrie */}
      <img data-bg src={project.cover} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/70 to-brand-900/20" />

      <div className="container-site relative grid h-full grid-rows-[1fr_auto] items-center gap-6 pb-8 pt-24 lg:grid-cols-12 lg:grid-rows-1 lg:pb-0">
        {/* Photo */}
        <div className="flex h-full min-h-0 items-center justify-center lg:order-2 lg:col-span-7 lg:col-start-6">
          <Link to={`/realisations/${project.slug}`} className="relative block max-h-full" aria-label={`Voir ${project.title}`}>
            <img
              data-pic
              src={project.cover}
              alt={project.title}
              loading="lazy"
              decoding="async"
              className="max-h-[42svh] w-auto max-w-full object-contain shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] lg:max-h-[74svh]"
            />
            {video && (
              <span className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em]">
                <Play className="size-3.5 fill-current" aria-hidden="true" /> Vidéo
              </span>
            )}
          </Link>
        </div>

        {/* Texte */}
        <div className="lg:order-1 lg:col-span-5">
          <p data-txt className="font-mono text-sm text-steel-400">{String(number).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
          <span data-txt className={`mt-4 inline-block px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${STATUS_STYLE[project.status]}`}>
            {PROJECT_STATUS[project.status]?.label}
          </span>
          <h3 data-txt className="font-wide mt-4 text-3xl font-extrabold leading-[1.02] sm:text-5xl">{project.title}</h3>
          <p data-txt className="mt-4 text-sm uppercase tracking-[0.18em] text-steel-400">
            {[project.category, project.location, project.period].filter(Boolean).join(' · ')}
          </p>
          {project.description && (
            <p data-txt className="mt-5 line-clamp-3 max-w-md text-steel-300 sm:line-clamp-none">{project.description}</p>
          )}
          <Link data-txt to={`/realisations/${project.slug}`} className="group mt-7 inline-flex items-center gap-3 bg-brand-500 px-6 py-3.5 text-sm font-semibold hover:bg-brand-400">
            Découvrir le projet <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function CinemaView() {
  let n = 0
  const total = projects.length
  return (
    <div className="relative">
      {CHAPTERS.map((c, i) => {
        const list = projects.filter((p) => p.status === c.status)
        if (!list.length) return null
        return (
          <div key={c.status} className="relative">
            <ChapterCard index={i} status={c.status} text={c.text} count={list.length} />
            {list.map((p) => {
              n += 1
              return <ProjectScene key={p.slug} project={p} number={n} total={total} />
            })}
          </div>
        )
      })}
    </div>
  )
}
