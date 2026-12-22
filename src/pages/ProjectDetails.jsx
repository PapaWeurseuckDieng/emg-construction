/* =====================================================================
   ProjectDetails — fiche d'un projet (/realisations/:slug).
   Image principale, informations, galerie (avec visionneuse plein
   écran), vidéos et navigation vers le projet suivant.
   ===================================================================== */
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Media from '../components/common/Media'
import VideoPlayer from '../components/common/VideoPlayer'
import Lightbox from '../components/projects/Lightbox'
import NotFound from './NotFound'
import { getProjectBySlug, projects, PROJECT_STATUS } from '../data/projects'

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const [open, setOpen] = useState(null) // index de la photo ouverte
  if (!project) return <NotFound />

  const gallery = project.gallery?.length ? project.gallery : [{ src: project.cover }]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  const facts = [
    ['Statut', PROJECT_STATUS[project.status]?.label],
    ['Catégorie', project.category],
    ['Localisation', project.location],
    ['Période', project.period],
  ].filter(([, v]) => v)

  return (
    <>
      <Seo title={project.title} description={project.description || `${project.title} — projet d’EMG Construction, entreprise de BTP à Dakar.`} image={project.cover} />
      <PageHeader eyebrow={`${PROJECT_STATUS[project.status]?.label} · ${project.category}`} title={project.title} />

      <section className="bg-paper pb-24 sm:pb-32">
        {/* Image principale */}
        <div className="container-site relative -mt-10">
          <button type="button" onClick={() => setOpen(0)} className="group relative block w-full" aria-label="Agrandir la photo">
            <Media src={gallery[0].src} alt={project.title} seed={project.id} priority className="aspect-[4/3] sm:aspect-[16/8]" />
            <span className="absolute bottom-5 right-5 grid size-12 place-items-center bg-white/90 text-ink transition-colors group-hover:bg-brand-500 group-hover:text-white">
              <Expand className="size-5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Informations */}
        <div className="container-site mt-16 grid gap-12 lg:grid-cols-12">
          <dl className="grid grid-cols-2 gap-6 lg:col-span-4 lg:grid-cols-1">
            {facts.map(([k, v]) => (
              <div key={k} className="border-t border-ink/10 pt-4">
                <dt className="text-xs uppercase tracking-[0.18em] text-steel-500">{k}</dt>
                <dd className="mt-2 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          {project.description && (
            <p className="text-xl leading-relaxed sm:text-2xl lg:col-span-7 lg:col-start-6">{project.description}</p>
          )}
        </div>

        {/* Vidéos */}
        {project.videos?.length > 0 && (
          <div className="container-site mt-20">
            <h2 className="eyebrow text-brand-500">En vidéo</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {project.videos.map((v) => (
                <VideoPlayer key={v.src} src={v.src} poster={v.poster} title={v.title} className="aspect-[9/16]" />
              ))}
            </div>
          </div>
        )}

        {/* Galerie */}
        {gallery.length > 1 && (
          <div className="container-site mt-20">
            <h2 className="eyebrow text-brand-500">Galerie</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
              {gallery.map((g, i) => (
                <button key={g.src} type="button" onClick={() => setOpen(i)} className="group text-left" aria-label={`Agrandir : ${g.caption || `photo ${i + 1}`}`}>
                  <Media src={g.src} alt={g.caption || project.title} seed={project.id + i} className="aspect-[4/3] transition-opacity group-hover:opacity-85" />
                  {g.caption && <p className="mt-3 text-sm text-steel-500">{g.caption}</p>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="container-site mt-24 flex flex-col justify-between gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center">
          <Link to="/realisations" className="inline-flex items-center gap-3 text-sm font-semibold hover:text-brand-500">
            <ArrowLeft className="size-4" aria-hidden="true" /> Toutes les réalisations
          </Link>
          <Link to={`/realisations/${next.slug}`} className="group inline-flex items-center gap-4 text-right">
            <span>
              <span className="block text-xs uppercase tracking-[0.18em] text-steel-500">Projet suivant</span>
              <span className="font-wide font-semibold group-hover:text-brand-500">{next.title}</span>
            </span>
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {open != null && <Lightbox items={gallery} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </>
  )
}
