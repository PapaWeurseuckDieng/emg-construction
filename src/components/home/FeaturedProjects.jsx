/* =====================================================================
   FeaturedProjects — aperçu des réalisations mises en avant
   (projets avec featured: true dans data/projects.js).
   ===================================================================== */
import { Link } from 'react-router'
import { useReveal } from '../../hooks/useReveal'
import { getFeaturedProjects, projects, PROJECT_STATUS } from '../../data/projects'
import SectionHeading from '../common/SectionHeading'
import ProjectCard from '../projects/ProjectCard'
import Button from '../common/Button'

const STATUS_PARAM = { completed: 'realises', ongoing: 'en-cours', upcoming: 'en-perspective' }

export default function FeaturedProjects() {
  const ref = useReveal()
  const featured = getFeaturedProjects().slice(0, 3)
  const [first, ...others] = featured
  const hasPlaceholders = featured.some((p) => p.placeholder)

  // Nombre de projets par statut (affiché sous le titre)
  const counts = Object.keys(PROJECT_STATUS).map((key) => ({
    key,
    label: PROJECT_STATUS[key].plural,
    count: projects.filter((p) => p.status === key).length,
  }))

  if (!first) return null

  return (
    <section ref={ref} className="bg-brand-900 py-24 text-white sm:py-32">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            tone="light"
            eyebrow="Nos réalisations"
            title="Des ouvrages pensés pour durer."
            intro="Projets livrés, chantiers en cours et projets en perspective : découvrez le travail de nos équipes."
          />
          <ul data-reveal className="flex gap-6 text-sm sm:gap-8">
            {counts.map((c) => (
              <li key={c.key}>
                <Link to={`/realisations?statut=${STATUS_PARAM[c.key]}`} className="group flex flex-col gap-1">
                  <span className="font-wide text-3xl font-bold text-white group-hover:text-brand-300">{String(c.count).padStart(2, '0')}</span>
                  <span className="text-steel-400 group-hover:text-white">{c.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {hasPlaceholders && (
          <p data-reveal className="mt-10 border-l-2 border-brand-400 pl-4 text-sm text-steel-400">
            Projets d'exemple : les réalisations réelles et leurs photos seront intégrées prochainement.
          </p>
        )}

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7"><ProjectCard project={first} size="large" /></div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:flex lg:flex-col lg:justify-end">
            {others.map((p, i) => <ProjectCard key={p.id} project={p} index={i + 1} />)}
          </div>
        </div>

        <div data-reveal className="mt-16 flex justify-center">
          <Button to="/realisations" variant="ghost">Voir toutes les réalisations</Button>
        </div>
      </div>
    </section>
  )
}
