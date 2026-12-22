/* =====================================================================
   ArchitecturalPlaceholder — visuel "plan d'architecte" affiché tant que
   la vraie photo n'est pas fournie. Le dessin varie selon "seed" pour que
   deux cartes voisines ne se ressemblent pas.
   ===================================================================== */

export default function ArchitecturalPlaceholder({ seed = 1, label = 'Photo à venir', className = '' }) {
  // Générateur pseudo-aléatoire déterministe (même seed → même dessin)
  let s = seed * 9301 + 49297
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280)

  // Silhouette de bâtiments générée à partir du seed
  const buildings = []
  let x = 20
  while (x < 380) {
    const w = 30 + rand() * 50
    const h = 60 + rand() * 170
    buildings.push({ x, w, h })
    x += w + 6 + rand() * 10
  }

  return (
    <div className={`relative h-full w-full bg-brand-900 ${className}`} role="img" aria-label={label}>
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id={`grid-${seed}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#6ea3e6" strokeOpacity="0.12" strokeWidth="0.6" />
        </pattern>
        <linearGradient id={`fade-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0056b5" stopOpacity="0.35" />
          <stop offset="1" stopColor="#07111f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#grid-${seed})`} />
      <rect width="400" height="300" fill={`url(#fade-${seed})`} />
      {buildings.map((b, i) => (
        <g key={i}>
          <rect
            x={b.x} y={270 - b.h} width={b.w} height={b.h}
            fill={i % 3 === 1 ? '#0056b5' : '#0c1a2e'}
            fillOpacity={i % 3 === 1 ? 0.55 : 0.9}
            stroke="#6ea3e6" strokeOpacity="0.5" strokeWidth="0.8"
          />
          {/* Lignes d'étages */}
          {Array.from({ length: Math.floor(b.h / 16) }).map((_, j) => (
            <line key={j} x1={b.x} x2={b.x + b.w} y1={270 - j * 16} y2={270 - j * 16} stroke="#6ea3e6" strokeOpacity="0.18" strokeWidth="0.6" />
          ))}
        </g>
      ))}
      <line x1="0" x2="400" y1="270" y2="270" stroke="#2f7de1" strokeWidth="1.2" />
    </svg>
    {/* Libellé en HTML : taille fixe, quel que soit le format de l'image */}
    <span className="absolute right-4 top-4 max-w-[55%] truncate text-right text-[0.65rem] uppercase tracking-[0.2em] text-steel-400">
      {label}
    </span>
    </div>
  )
}
