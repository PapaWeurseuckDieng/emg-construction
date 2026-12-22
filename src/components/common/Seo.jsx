/* =====================================================================
   Seo — titre, description, lien canonique et partage de chaque page.
   React 19 place automatiquement <title>, <meta> et <link> dans le <head>.
     raw   : utiliser le titre tel quel (sans suffixe " | EMG Construction")
     image : image de partage propre à la page (sinon /og-image.jpg)
     noindex : page à ne pas référencer (ex. page 404)
   L'adresse du site vient de VITE_SITE_URL (fichier .env).
   ===================================================================== */
import { useLocation } from 'react-router'

export const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')

export default function Seo({ title, description, image, raw = false, noindex = false }) {
  const { pathname } = useLocation()
  const fullTitle = raw ? title : `${title} | EMG Construction`
  const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`
  const img = `${SITE_URL}${image || '/og-image.jpg'}`

  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noindex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={img} />
    </>
  )
}
