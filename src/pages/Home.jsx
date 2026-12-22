/* =====================================================================
   Page d'accueil — assemble les sections dans l'ordre d'affichage.
   Pour réordonner ou masquer une section, il suffit de modifier la liste.
   ===================================================================== */
import HeroSection from '../components/home/HeroSection'
import IntroSection from '../components/home/IntroSection'
import FeaturedProjects from '../components/home/FeaturedProjects'
import ExpertiseSection from '../components/home/ExpertiseSection'
import KeyFigures from '../components/home/KeyFigures'
import HighlightVideo from '../components/home/HighlightVideo'
import Seo from '../components/common/Seo'

export default function Home() {
  return (
    <>
      <Seo
        title="EMG Construction — Entreprise de BTP à Dakar, Sénégal"
        description="EMG Construction, entreprise de BTP à Dakar : construction, études et conception, rénovation, finitions, revêtements et décoration."
        raw
      />
      <HeroSection />
      <IntroSection />
      <ExpertiseSection />
      <FeaturedProjects />
      <KeyFigures />
      <HighlightVideo />
    </>
  )
}
