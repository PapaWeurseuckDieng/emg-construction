/* =====================================================================
   SectionHeading — sur-titre + titre de section, réutilisé partout.
   tone : 'dark' (texte foncé sur fond clair) | 'light' (sur fond sombre)
   ===================================================================== */

export default function SectionHeading({ eyebrow, title, intro, tone = 'dark', className = '' }) {
  const light = tone === 'light'
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && (
        <p data-reveal className={`eyebrow ${light ? 'text-brand-300' : 'text-brand-500'}`}>{eyebrow}</p>
      )}
      <h2
        data-reveal
        className={`font-wide mt-5 text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {intro && (
        <p data-reveal className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${light ? 'text-steel-300' : 'text-steel-500'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}
