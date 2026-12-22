/* =====================================================================
   ProjectCard — carte de projet (réutilisée accueil + portfolio).
   Survol : zoom de l'image, trame "plan" qui apparaît, flèche qui glisse.
   size : 'large' | 'normal' (proportions de l'image)
   ===================================================================== */
import { Link } from 'react-router'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Media from '../common/Media'
import { PROJECT_STATUS } from '../../data/projects'

// Couleur de la pastille selon le statut
const STATUS_STYLE = {
  completed: 'bg-white text-ink',
  ongoing: 'bg-brand-500 text-white',
  upcoming: 'border border-white/40 text-white',
}

export default function ProjectCard({ project, size = 'normal', index = 0 }) {
  return (
    <Link to={`/realisations/${project.slug}`} className="group block" aria-label={`${project.title} — voir le projet`}>
      <div data-reveal="image" className={`relative overflow-hidden ${size === 'large' ? 'aspect-[4/5] sm:aspect-[16/11] lg:aspect-[5/6]' : 'aspect-[4/3]'}`}>
        <Media
          src={project.cover}
          alt={project.title}
          seed={project.id + index}
          className="h-full w-full transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
        />
        {/* Trame "plan" au survol */}
        <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className={`absolute left-5 top-5 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${STATUS_STYLE[project.status]}`}>
          {PROJECT_STATUS[project.status]?.label}
        </span>
        <span className="absolute bottom-5 right-5 grid size-12 translate-y-3 place-items-center bg-brand-500 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
      <div data-reveal className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-wide text-xl font-semibold leading-tight text-white transition-colors group-hover:text-brand-300">{project.title}</h3>
          <p className="mt-2 flex items-center gap-2 text-sm text-steel-400">
            <MapPin className="size-3.5" aria-hidden="true" /> {project.location}
          </p>
        </div>
        <span className="shrink-0 pt-1 text-xs uppercase tracking-[0.18em] text-steel-400">{project.category}</span>
      </div>
    </Link>
  )
}
