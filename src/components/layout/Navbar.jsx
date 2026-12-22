/* =====================================================================
   Navbar — barre de navigation fixe.
     - transparente au-dessus des en-têtes sombres, puis fond blanc
       translucide dès que l'on fait défiler la page
     - se masque en descendant, réapparaît en remontant
     - menu plein écran animé sur mobile
   ===================================================================== */
import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { Menu, X, Phone } from 'lucide-react'
import Logo from '../common/Logo'
import { navigation } from '../../data/navigation'
import { company } from '../../data/company'
import { gsap, useGSAP } from '../../utils/gsap'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const { pathname } = useLocation()

  // Fermer le menu mobile à chaque changement de page
  useEffect(() => setOpen(false), [pathname])

  // Bloquer le défilement de la page quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Suivi du défilement : fond de la barre + masquage en descendant
  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 400 && y > lastY)
      lastY = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Animation d'ouverture du menu mobile (liens en cascade)
  useGSAP(() => {
    if (!open) return
    gsap.fromTo(menuRef.current.querySelectorAll('[data-menu-item]'),
      { y: 60, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.9, delay: 0.1 })
  }, { dependencies: [open], scope: menuRef })

  const solid = scrolled && !open // fond blanc uniquement si on a défilé
  const tone = solid ? 'dark' : 'light'

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      } ${solid ? 'bg-white/85 shadow-[0_1px_0_rgba(11,13,18,0.08)] backdrop-blur-md' : 'bg-transparent'}`}
    >
      <nav className="container-site flex h-20 items-center justify-between" aria-label="Navigation principale">
        <Logo tone={tone} className="relative z-10" />

        {/* Liens — ordinateur */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-brand-400 after:transition-transform after:duration-500 ${
                    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                  } ${solid ? 'text-ink' : 'text-white/90 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="relative z-10 flex items-center gap-3">
          <a
            href={`tel:${company.contact.phoneIntl}`}
            className="hidden items-center gap-2 bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-400 sm:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {company.contact.phone}
          </a>
          {/* Bouton menu — mobile/tablette */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`grid size-11 place-items-center lg:hidden ${solid ? 'text-ink' : 'text-white'}`}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

    </header>

      {/* Menu plein écran — mobile/tablette.
          Placé HORS du <header> : le header est animé (translate / flou),
          ce qui confinerait un élément « fixed » à ses 80 px de hauteur. */}
      <div
        id="menu-mobile"
        ref={menuRef}
        className={`blueprint-grid fixed inset-0 z-40 bg-brand-900 transition-[clip-path] duration-700 ease-out-expo lg:hidden ${
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'
        }`}
      >
        <ul className="container-site flex h-full flex-col justify-center gap-2 pt-20">
          {navigation.map((item, i) => (
            <li key={item.to} data-menu-item>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-wide flex items-baseline gap-4 py-2 text-3xl font-bold sm:text-5xl ${isActive ? 'text-brand-400' : 'text-white'}`
                }
              >
                <span className="text-xs font-medium text-steel-400">0{i + 1}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
          <li data-menu-item className="mt-10 text-sm text-steel-300">
            <a href={`tel:${company.contact.phoneIntl}`} className="block">{company.contact.phone}</a>
            <a href={`mailto:${company.contact.email}`} className="block">{company.contact.email}</a>
          </li>
        </ul>
      </div>
    </>
  )
}
