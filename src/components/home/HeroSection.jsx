/* =====================================================================
   HeroSection — en-tête de la page d'accueil.
   Arrière-plan : courte vidéo en boucle montée à partir de 3 réalisations
   (public/videos/accueil-fond.mp4 : zoom lent + fondus enchaînés).
   Si l'utilisateur réduit les animations, seule l'image fixe s'affiche.
   ===================================================================== */
import { useMemo, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import Button from '../common/Button'
import Icon from '../common/Icon'
import { company } from '../../data/company'
import { services } from '../../data/services'
import { prefersReducedMotion } from '../../utils/device'
import { gsap, useGSAP } from '../../utils/gsap'

const BG_VIDEO = '/videos/accueil-fond.mp4'
const BG_POSTER = '/videos/accueil-fond.jpg'

// Le slogan découpé en lignes pour l'animation (modifiable librement)
const TITLE_LINES = ["Bâtissons l'avenir", 'avec solidité', 'et élégance.']

export default function HeroSection() {
  const root = useRef(null)
  const reduced = useMemo(() => prefersReducedMotion(), [])

  useGSAP(() => {
    if (reduced) return
    const tl = gsap.timeline({ delay: 0.2 })
    tl.from('[data-hero-line]', { yPercent: 110, duration: 1.4, stagger: 0.12 })
      .from('[data-hero-fade]', { autoAlpha: 0, y: 24, stagger: 0.1 }, '-=0.9')
      .from('[data-hero-service]', { autoAlpha: 0, y: 20, stagger: 0.08 }, '-=0.8')
  }, { scope: root })

  return (
    <section ref={root} className="relative isolate flex h-[100svh] min-h-[640px] flex-col overflow-hidden bg-brand-900 text-white">
      {/* Arrière-plan vidéo */}
      <div className="absolute inset-0 -z-10">
        {reduced ? (
          <img src={BG_POSTER} alt="" className="h-full w-full object-cover" />
        ) : (
          <video
            className="h-full w-full object-cover"
            src={BG_VIDEO}
            poster={BG_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        )}
        {/* Voiles sombres pour la lisibilité du texte */}
        <div className="pointer-events-none absolute inset-0 bg-brand-900/45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-brand-900 to-transparent" />
      </div>

      {/* Texte principal */}
      <div className="container-site flex flex-1 flex-col justify-center pt-24">
        <p data-hero-fade className="eyebrow text-brand-300">BTP<span className="hidden sm:inline">&nbsp;· Construction · Rénovation</span>&nbsp;· Dakar, Sénégal</p>
        <h1 className="font-wide mt-6 max-w-4xl text-[2.4rem] font-extrabold leading-[0.98] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
          {TITLE_LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span data-hero-line className={`block ${i === 1 ? 'text-brand-400' : ''}`}>{line}</span>
            </span>
          ))}
        </h1>
        <p data-hero-fade className="mt-8 max-w-lg text-base leading-relaxed text-steel-300 sm:text-lg">
          {company.pitch}
        </p>
        <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
          <Button to="/realisations">Nos réalisations</Button>
          <Button to="/contact" variant="ghost">Demander un devis</Button>
        </div>
      </div>

      {/* Bandeau des métiers */}
      <div className="container-site pb-8">
        <div className="flex items-end justify-between gap-6 border-t border-white/15 pt-6">
          <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
            {services.map((s) => (
              <li key={s.slug} data-hero-service className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-steel-300">
                <Icon name={s.icon} className="size-4 shrink-0 text-brand-400" />
                {s.title}
              </li>
            ))}
          </ul>
          <a href="#presentation" className="hidden items-center gap-2 text-xs uppercase tracking-[0.2em] text-steel-400 transition-colors hover:text-white md:flex">
            Défiler <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
