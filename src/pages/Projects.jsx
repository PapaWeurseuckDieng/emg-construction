/* =====================================================================
   Page Réalisations — deux façons de visiter le portfolio :
     - vue « Cinéma » (par défaut) : scènes plein écran par chapitre ;
     - vue « Grille » : toutes les cartes, filtrables par statut et
       catégorie (?vue=grille&statut=en-cours&categorie=Résidentiel).
   Un lien avec ?statut=… ouvre directement la grille filtrée.
   ===================================================================== */
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import ProjectCard from '../components/projects/ProjectCard'
import CinemaView from '../components/projects/CinemaView'
import { projects, PROJECT_STATUS, PROJECT_CATEGORIES } from '../data/projects'

// Correspondance statut ↔ paramètre d'URL lisible
const STATUS_PARAM = { completed: 'realises', ongoing: 'en-cours', upcoming: 'en-perspective' }
const PARAM_STATUS = Object.fromEntries(Object.entries(STATUS_PARAM).map(([k, v]) => [v, k]))

function FilterButton({ active, onClick, children, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors ${
        active ? 'border-brand-500 bg-brand-500 text-white' : 'border-ink/15 text-ink hover:border-ink'
      }`}
    >
      {children}
      {count != null && <span className={`font-mono text-xs ${active ? 'text-brand-100' : 'text-steel-400'}`}>{count}</span>}
    </button>
  )
}

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const status = PARAM_STATUS[params.get('statut')] ?? 'all'
  const category = params.get('categorie') ?? 'all'
  const grid = params.get('vue') === 'grille' || params.has('statut') || params.has('categorie')

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value === 'all') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const byStatus = useMemo(() => (status === 'all' ? projects : projects.filter((p) => p.status === status)), [status])
  const visible = useMemo(() => (category === 'all' ? byStatus : byStatus.filter((p) => p.category === category)), [byStatus, category])

  return (
    <>
      <Seo title="Nos réalisations" description="Réalisations d’EMG Construction au Sénégal : immeubles, villas, maisons et mosquées livrés, chantiers en cours et projets en perspective." />
      <PageHeader
        eyebrow="Portfolio"
        title="Nos réalisations."
        intro="Projets livrés, chantiers en cours et projets en perspective : découvrez le travail de nos équipes."
      />

      {/* Choix de la vue */}
      <div className="bg-brand-900 text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex text-sm font-semibold" role="group" aria-label="Mode d'affichage">
            {[['cinema', 'Vue cinéma'], ['grille', 'Vue grille']].map(([v, label]) => {
              const active = (v === 'grille') === grid
              return (
                <button
                  key={v}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setParams(v === 'grille' ? { vue: 'grille' } : {}, { replace: true, preventScrollReset: true })}
                  className={`border px-4 py-2.5 transition-colors ${active ? 'border-white bg-white text-ink' : 'border-white/20 hover:border-white'}`}
                >
                  {label}
                </button>
              )
            })}
          </div>
          {!grid && (
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-steel-400" aria-label="Chapitres">
              {Object.entries(PROJECT_STATUS).map(([key, s]) => (
                <a key={key} href={`#chapitre-${key}`} className="hover:text-white">{s.plural}</a>
              ))}
            </nav>
          )}
        </div>
      </div>

      {!grid ? <CinemaView /> : (
      <section className="bg-brand-900 pb-24 text-white sm:pb-32">
        <div className="container-site">
          {/* Filtres */}
          <div className="sticky top-20 z-20 -mx-5 border-b border-white/10 bg-brand-900/95 px-5 py-5 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            <div className="flex flex-wrap gap-2 [&_button:not([aria-pressed=true])]:border-white/20 [&_button:not([aria-pressed=true])]:text-white [&_button:not([aria-pressed=true]):hover]:border-white">
              <FilterButton active={status === 'all'} onClick={() => update('statut', 'all')} count={projects.length}>Tous</FilterButton>
              {Object.entries(PROJECT_STATUS).map(([key, s]) => (
                <FilterButton
                  key={key}
                  active={status === key}
                  onClick={() => update('statut', STATUS_PARAM[key])}
                  count={projects.filter((p) => p.status === key).length}
                >
                  {s.plural.replace('Projets ', '').replace(/^./, (c) => c.toUpperCase())}
                </FilterButton>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {['all', ...PROJECT_CATEGORIES].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => update('categorie', c)}
                  aria-pressed={category === c}
                  className={`py-1 transition-colors ${category === c ? 'text-brand-300 underline underline-offset-8' : 'text-steel-400 hover:text-white'}`}
                >
                  {c === 'all' ? 'Toutes catégories' : c}
                </button>
              ))}
            </div>
          </div>

          {/* Grille */}
          {visible.length > 0 ? (
            <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          ) : (
            <p className="mt-14 text-steel-400">Aucun projet ne correspond à ces filtres pour le moment.</p>
          )}
        </div>
      </section>
      )}
    </>
  )
}
