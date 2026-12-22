/* =====================================================================
   Domaines d'expertise — repris du logo et de l'affiche.
   "icon" = nom d'une icône Lucide (https://lucide.dev/icons).
   "image" = photo d'illustration ; "credit" = mention obligatoire pour une photo sous licence.
   "details" = prestations listées sur la page Expertises (à adapter).
   ===================================================================== */

export const services = [
  {
    slug: 'construction',
    icon: 'Building2',
    title: 'Construction',
    summary: 'Maisons individuelles, immeubles, villas, bâtiments commerciaux et ouvrages professionnels.',
    image: '/images/projets/immeuble-r8-balcons-arrondis/01.jpg',
    description:
      'Construction de bâtiments de A à Z : maisons individuelles, immeubles, villas, bâtiments commerciaux et ouvrages professionnels, dans le respect des normes techniques.',
    details: ['Maisons individuelles et villas', 'Immeubles', 'Bâtiments commerciaux', 'Ouvrages professionnels'],
  },
  {
    slug: 'etudes-conception',
    icon: 'DraftingCompass',
    title: 'Études & conception',
    summary: 'Plans architecturaux, béton armé, études techniques, modélisation 3D.',
    image: '/images/projets/mosquee-minarets-dores/01.jpg',
    imageFit: 'contain', // image affichée en entier (non recadrée) sur la page Expertises
    description:
      'Avant de bâtir, nous concevons : plans architecturaux, plans de béton armé, études techniques, modélisation 3D et perspectives réalistes pour vous projeter dans votre futur bâtiment.',
    details: ['Plans architecturaux', 'Plans de béton armé', 'Études techniques', 'Modélisation 3D et perspectives réalistes'],
  },
  {
    slug: 'renovation',
    icon: 'House',
    title: 'Rénovation',
    summary: 'Transformation, modernisation et remise en état de bâtiments.',
    image: '/images/expertises/renovation.jpg',
    credit: 'Photo : Wikimedia Commons (CC0)',
    description:
      'Rénovation et réhabilitation : nous transformons, modernisons et remettons en état vos bâtiments pour leur donner une seconde vie.',
    details: ['Transformation', 'Modernisation', 'Remise en état', 'Réhabilitation'],
  },
  {
    slug: 'finitions',
    icon: 'PaintRoller',
    title: 'Finitions',
    summary: 'Carrelage, peinture, plomberie, électricité, étanchéité, aménagement intérieur.',
    image: '/images/expertises/finitions.jpg',
    credit: 'Photo : Santeri Viinamäki, CC BY-SA 4.0',
    description:
      'Les finitions font la qualité perçue d’un bâtiment. Nos équipes soignent chaque détail, du sol au plafond.',
    details: ['Carrelage', 'Peinture', 'Plomberie', 'Électricité', 'Étanchéité', 'Aménagement intérieur'],
  },
  {
    slug: 'revetements-decoration',
    icon: 'Sparkles',
    title: 'Revêtements & décoration',
    summary: 'Résine époxy, revêtements de sol et solutions décoratives modernes.',
    image: '/images/projets/mosquee-decor-staff/01.jpg',
    description:
      'Résine époxy, revêtements de sol et solutions décoratives modernes pour des espaces élégants et durables.',
    details: ['Résine époxy', 'Revêtements de sol', 'Solutions décoratives modernes', 'Staff et moulures'],
  },
]
