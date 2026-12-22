/* =====================================================================
   Page Contact — coordonnées + petit formulaire.
   Le formulaire ne nécessite aucun serveur : il prépare un message
   envoyé via WhatsApp (ou par email) au numéro de l'entreprise.
   ===================================================================== */
import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import SocialIcon from '../components/common/SocialIcon'
import { useReveal } from '../hooks/useReveal'
import { company } from '../data/company'
import { services } from '../data/services'

const field = 'w-full border border-ink/15 bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-steel-400 focus:border-brand-500'

export default function Contact() {
  const ref = useReveal()
  const { phone, phoneIntl, phone2, phone2Intl, whatsapp, email, address } = company.contact
  const [form, setForm] = useState({ name: '', phone: '', type: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Texte du message préparé à partir du formulaire
  const details = [
    form.type && `Type de projet : ${form.type}`,
    form.name && `Nom : ${form.name}`,
    form.phone && `Téléphone : ${form.phone}`,
  ].filter(Boolean)
  const body = [
    `Bonjour ${company.name},`,
    '',
    form.message || 'Je souhaite vous parler d’un projet.',
    ...(details.length ? ['', ...details] : []),
  ].join('\n')

  const sendWhatsApp = (e) => {
    e.preventDefault()
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener')
  }
  const mailHref = `mailto:${email}?subject=${encodeURIComponent('Demande de devis — ' + (form.type || 'Projet'))}&body=${encodeURIComponent(body)}`

  const cards = [
    { icon: <Phone className="size-5" />, label: 'Contact commercial', value: phone, href: `tel:${phoneIntl}` },
    phone2 && { icon: <Phone className="size-5" />, label: 'Téléphone', value: phone2, href: `tel:${phone2Intl}` },
    { icon: <SocialIcon name="WhatsApp" className="size-5" />, label: 'WhatsApp', value: 'Écrire un message', href: `https://wa.me/${whatsapp}` },
    { icon: <Mail className="size-5" />, label: 'Email', value: email, href: `mailto:${email}` },
    { icon: <MapPin className="size-5" />, label: 'Zone', value: address },
  ].filter(Boolean)

  return (
    <>
      <Seo title="Contact" description="Contactez EMG Construction à Dakar : 76 141 13 98, WhatsApp ou email. Demandez un devis pour votre projet de construction ou de rénovation." />
      <PageHeader eyebrow="Contact" title="Parlons de votre projet." intro="Téléphone, WhatsApp ou email : choisissez le moyen qui vous convient." />

      <section ref={ref} className="bg-paper py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          {/* Coordonnées */}
          <ul className="grid content-start gap-3 lg:col-span-5">
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center bg-brand-50 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-steel-500">{c.label}</span>
                    <span className="mt-0.5 block truncate font-semibold">{c.value}</span>
                  </span>
                </>
              )
              const cls = 'group flex items-center gap-4 border border-ink/10 bg-white p-4 transition-all duration-300'
              return (
                <li key={c.label} data-reveal>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className={`${cls} hover:-translate-y-0.5 hover:border-brand-500/50 hover:shadow-lg hover:shadow-brand-900/10`}>{inner}</a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Formulaire */}
          <form data-reveal onSubmit={sendWhatsApp} className="border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-wide text-2xl font-bold">Demande de devis</h2>
            <p className="mt-2 text-sm text-steel-500">Décrivez votre projet, nous vous répondons rapidement.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                Nom
                <input name="name" value={form.name} onChange={update} className={field} placeholder="Votre nom" autoComplete="name" />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Téléphone
                <input name="phone" value={form.phone} onChange={update} className={field} placeholder="77 000 00 00" type="tel" autoComplete="tel" />
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                Type de projet
                <select name="type" value={form.type} onChange={update} className={field}>
                  <option value="">Choisir…</option>
                  {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                  <option>Autre</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                Message
                <textarea name="message" value={form.message} onChange={update} rows={5} required className={`${field} resize-y`}
                  placeholder="Ex. : construction d'une villa R+1 à Dakar, terrain disponible…" />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" className="inline-flex items-center gap-2 bg-brand-500 px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-400">
                <Send className="size-3.5" aria-hidden="true" /> Envoyer via WhatsApp
              </button>
              <a href={mailHref} className="inline-flex items-center gap-2 border border-ink/15 px-5 py-2.5 text-[13px] font-semibold transition-colors hover:border-ink">
                <Mail className="size-3.5" aria-hidden="true" /> Envoyer par email
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
