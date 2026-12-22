/* =====================================================================
   App — déclaration des routes du site.
   L'accueil est chargé immédiatement ; les autres pages sont chargées
   à la demande (lazy) pour alléger le premier affichage.
   ===================================================================== */
import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))
const Services = lazy(() => import('./pages/Services'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Écran d'attente minimal pendant le chargement d'une page
const PageLoader = () => <div className="min-h-svh bg-brand-900" />

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="a-propos" element={<About />} />
            <Route path="realisations" element={<Projects />} />
            <Route path="realisations/:slug" element={<ProjectDetails />} />
            <Route path="expertises" element={<Services />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
