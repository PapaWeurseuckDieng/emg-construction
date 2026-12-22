/* =====================================================================
   Footer — pied de page simplifié : identité, liens, contact.
   ===================================================================== */
import { Link } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../common/Logo'
import SocialIcon from '../common/SocialIcon'
import { company } from '../../data/company'
import { navigation } from '../../data/navigation'

export default function Footer() {
  const socials = company.socials.filter((s) => s.url) // n'affiche que les réseaux renseignés
  const { phone, phoneIntl, phone2, phone2Intl, email, address } = company.contact

  return (
    <footer className="bg-ink text-sm text-steel-300">
      <div className="container-site flex flex-col gap-10 py-14 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xs">
          <Logo tone="light" />
          <p className="mt-5 leading-relaxed">{company.slogan}.</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                    className="grid size-9 place-items-center border border-white/15 transition-colors hover:border-brand-400 hover:text-white">
                    <SocialIcon name={s.name} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Pied de page">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {navigation.map((item) => (
              <li key={item.to}><Link to={item.to} className="transition-colors hover:text-white">{item.label}</Link></li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-3">
          <li className="flex items-center gap-3">
            <Phone className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
            <a href={`tel:${phoneIntl}`} className="hover:text-white">{phone}</a>
            {phone2 && <><span className="text-white/20">/</span><a href={`tel:${phone2Intl}`} className="hover:text-white">{phone2}</a></>}
          </li>
          <li className="flex items-center gap-3">
            <Mail className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
            <a href={`mailto:${email}`} className="break-all hover:text-white">{email}</a>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
            <span>{address}</span>
          </li>
        </ul>
      </div>

      <div className="border-t border-white/10">
        <p className="container-site py-5 text-xs text-steel-500">
          © {new Date().getFullYear()} {company.name} — {company.baseline}
        </p>
      </div>
    </footer>
  )
}
