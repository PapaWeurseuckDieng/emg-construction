/* =====================================================================
   Logo — version vectorielle simplifiée du logo EMG Construction
   (arc, trois tours, toit, lettres EMG), lisible sur fond clair ou sombre.
   Le logo original reste disponible : /public/images/logo/logo-emg.jpg

   Props :
     tone : 'light' (sur fond sombre) | 'dark' (sur fond clair)
   ===================================================================== */
import { Link } from 'react-router'

export default function Logo({ tone = 'light', className = '' }) {
  const main = tone === 'light' ? '#ffffff' : '#0b0d12'
  const muted = tone === 'light' ? '#9aa3b2' : '#6b7484'

  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="EMG Construction — accueil">
      <svg viewBox="0 0 56 48" className="h-10 w-auto shrink-0" aria-hidden="true">
        {/* Arc bleu */}
        <path d="M6 40 A24 24 0 0 1 44 8" fill="none" stroke="#0056b5" strokeWidth="2.5" />
        {/* Tours : gris, bleue (la plus haute), couleur principale */}
        <rect x="14" y="18" width="7" height="20" fill={muted} />
        <rect x="23" y="6" width="8" height="32" fill="#0056b5" className="transition-transform duration-500 group-hover:-translate-y-0.5" />
        <rect x="33" y="14" width="7" height="24" fill={main} />
        {/* Toit */}
        <path d="M4 44 L28 30 L52 44" fill="none" stroke="#2f7de1" strokeWidth="3" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-wide text-xl font-extrabold tracking-tight" style={{ color: main }}>
          EM<span className="text-brand-400">G</span>
        </span>
        <span className="font-wide mt-1 text-[0.55rem] font-semibold tracking-[0.32em]" style={{ color: muted }}>
          CONSTRUCTION
        </span>
      </span>
    </Link>
  )
}
