/* =====================================================================
   Layout — structure commune à toutes les pages :
   lien d'évitement (accessibilité), Navbar, contenu animé, Footer.
   ===================================================================== */
import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import PageTransition from './PageTransition'

export default function Layout() {
  return (
    <>
      {/* Permet aux utilisateurs clavier d'aller directement au contenu */}
      <a href="#contenu" className="sr-only z-[70] bg-brand-500 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Aller au contenu
      </a>
      <Navbar />
      <PageTransition>
        <main id="contenu">
          <Outlet />
        </main>
      </PageTransition>
      <Footer />
    </>
  )
}
