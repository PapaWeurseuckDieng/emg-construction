/* Page 404 */
import Seo from '../components/common/Seo'
import Button from '../components/common/Button'

export default function NotFound() {
  return (
    <section className="blueprint-grid flex min-h-[80svh] items-center bg-brand-900 pt-20 text-white">
      <Seo title="Page introuvable" noindex />
      <div className="container-site">
        <p className="font-wide text-8xl font-black text-brand-400 sm:text-9xl">404</p>
        <h1 className="font-wide mt-6 text-3xl font-bold sm:text-4xl">Cette page n'existe pas (encore).</h1>
        <div className="mt-10"><Button to="/">Retour à l'accueil</Button></div>
      </div>
    </section>
  )
}
