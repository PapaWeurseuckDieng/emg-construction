/* =====================================================================
   Icon — affiche une icône Lucide à partir de son nom (chaîne).
   Permet de choisir les icônes directement dans les fichiers de données
   (ex. services.js : icon: 'Building2').
   Pour ajouter une icône : l'importer ici et l'ajouter à la table.
   ===================================================================== */
import {
  BadgeCheck, Building2, ClipboardCheck, Clock, Handshake, HardHat,
  House, PaintRoller, ShieldCheck, Compass, DraftingCompass, Sparkles,
} from 'lucide-react'

const ICONS = {
  BadgeCheck, Building2, ClipboardCheck, Clock, Handshake, HardHat,
  House, PaintRoller, ShieldCheck, Compass, DraftingCompass, Sparkles,
}

export default function Icon({ name, ...props }) {
  const Component = ICONS[name] ?? Building2 // icône par défaut si nom inconnu
  return <Component aria-hidden="true" {...props} />
}
