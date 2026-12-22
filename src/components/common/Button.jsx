/* =====================================================================
   Button — bouton/lien unique du site.
     to      → lien interne (React Router)
     href    → lien externe (tel:, mailto:, https://…)
     variant → 'primary' | 'ghost' (contour clair) | 'dark'
   ===================================================================== */
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

const VARIANTS = {
  primary: 'bg-brand-500 text-white hover:bg-brand-400',
  ghost: 'border border-white/30 text-white hover:border-white hover:bg-white/5',
  dark: 'bg-ink text-white hover:bg-brand-700',
}

export default function Button({ to, href, variant = 'primary', icon = true, children, className = '', ...rest }) {
  const classes = `group inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold tracking-wide transition-colors duration-300 ${VARIANTS[variant]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  )

  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>
  return (
    <a href={href} className={classes} target={href?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" {...rest}>
      {content}
    </a>
  )
}
