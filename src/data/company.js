/* =====================================================================
   Informations générales sur EMG Construction.
   Toutes les données proviennent du logo et de l'affiche fournis.
   Les champs marqués "À COMPLÉTER" sont à renseigner par l'entreprise.
   ===================================================================== */

export const company = {
  name: 'EMG Construction',
  shortName: 'EMG',
  slogan: "Bâtissons l'avenir avec solidité et élégance",
  baseline: 'La base solide de vos projets.',
  accroche: 'Votre projet, notre engagement !',
  pitch:
    'Transformer vos idées en réalisations concrètes, durables et esthétiques.',

  contact: {
    // Numéro mis en avant (bouton « Appeler » du menu) : contact commercial
    phone: '76 141 13 98',
    phoneIntl: '+221761411398',
    // Second numéro (affiche)
    phone2: '77 513 13 98',
    phone2Intl: '+221775131398',
    whatsapp: '221775131398',   // numéro WhatsApp sans "+" (À VÉRIFIER)
    email: 'emgconstruction@gmail.com',
    address: 'Dakar et environs, Sénégal', // À COMPLÉTER : adresse précise du siège
    mapsUrl: '', // À COMPLÉTER : lien Google Maps du siège
  },

  // Laisser l'URL vide ("") pour masquer un réseau
  socials: [
    { name: 'Facebook', label: 'EMG Construction', url: '' }, // À COMPLÉTER : URL de la page
    { name: 'Instagram', label: '', url: '' },
    { name: 'LinkedIn', label: '', url: '' },
  ],
}

/* Notre engagement (présentation de l'entreprise) */
export const commitments = [
  { icon: 'ShieldCheck', title: 'Qualité et excellence', text: 'Dans chaque réalisation.' },
  { icon: 'Clock', title: 'Respect des délais', text: 'Et de nos engagements.' },
  { icon: 'HardHat', title: 'Maîtrise technique', text: 'Et suivi des travaux.' },
  { icon: 'Sparkles', title: 'Innovation', text: 'Et modernité.' },
  { icon: 'Handshake', title: 'Satisfaction', text: 'Et confiance de nos clients.' },
]

/* ---------------------------------------------------------------------
   Chiffres clés — ESTIMATIONS (plus de 10 ans d'expertise) à confirmer.
   --------------------------------------------------------------------- */
export const keyFigures = [
  { value: 10, suffix: '+', label: "Années d'expertise" },
  { value: 50, suffix: '+', label: 'Projets livrés' },
  { value: 10, suffix: '+', label: 'Chantiers en cours' },
  { value: 5, suffix: '', label: "Domaines d'intervention" },
]

/* ---------------------------------------------------------------------
   Mot du directeur — affiché sur l'accueil (extrait) et la page À propos.
   Photo : déposer le portrait dans /public/images/equipe/directeur.jpg
   (format portrait conseillé, 1200 px de haut minimum). Tant que la
   photo est absente, un visuel de remplacement s'affiche.
   ⚠️  Texte PROPOSÉ, à relire et modifier par le directeur.
   --------------------------------------------------------------------- */
export const director = {
  name: 'El Hadj Mamadou Gueye',
  role: 'Directeur général, EMG Construction',
  photo: '/images/equipe/directeur.jpg', // PROVISOIRE (illustration) : remplacer par une vraie photo
  quote: 'Bâtir, c’est prendre un engagement envers ceux qui vivront dans nos ouvrages.',
  message: [
    'Chez EMG Construction, chaque projet commence par une écoute : comprendre ce que le client imagine, ce qu’il peut investir et ce qu’il attend de son bâtiment pour les années à venir.',
    'Nos équipes accompagnent ensuite chaque étape, des plans aux finitions, avec la même exigence : des ouvrages solides, livrés dans les délais, au juste prix. Maisons familiales, immeubles ou édifices religieux, nous mettons le même soin à chaque chantier.',
    'Merci à tous nos clients pour leur confiance. Elle est la base solide sur laquelle nous continuons de bâtir.',
  ],
}

/* ---------------------------------------------------------------------
   Vidéo mise en avant (accueil + À propos).
   --------------------------------------------------------------------- */
export const highlightVideo = {
  src: '/videos/khalife-presentation-plans.mp4',
  poster: '/videos/khalife-presentation-plans.jpg',
  eyebrow: 'Un moment marquant',
  title: 'Présentation des plans au Khalife général des Mourides.',
  text: 'Le directeur d’EMG Construction présente les plans d’un projet au Khalife général des Mourides. Un honneur et une marque de confiance qui engagent toute notre équipe.',
}

/* ---------------------------------------------------------------------
   Page À propos — textes PROPOSÉS, à adapter.
   --------------------------------------------------------------------- */
export const about = {
  story: [
    'EMG CONSTRUCTION est une entreprise spécialisée dans le domaine du bâtiment et des travaux publics (BTP), qui accompagne ses clients dans la réalisation de leurs projets de construction, de rénovation et d’aménagement.',
    'Grâce à son savoir-faire, son professionnalisme et son engagement pour la qualité, EMG CONSTRUCTION propose des solutions adaptées aux besoins des particuliers, des professionnels, des entreprises et des institutions.',
  ],
  mission:
    'Transformer vos idées en réalisations concrètes, durables et esthétiques, en mettant l’accent sur la qualité des matériaux, le respect des normes techniques et la satisfaction de nos clients.',
  vision:
    'Devenir une entreprise de référence dans le secteur du BTP au Sénégal et contribuer au développement du secteur immobilier grâce à des constructions modernes, solides et durables.',
  // Étapes d'un projet (méthode de travail) — photos d'illustration libres de droits (CC0)
  process: [
    { image: '/images/methode/01-etude.jpg', title: 'Écoute & étude', text: 'Visite du terrain, besoins, budget et études techniques.' },
    { image: '/images/methode/02-plans.jpg', title: 'Plans & perspective 3D', text: 'Plans architecturaux, béton armé et perspectives réalistes.' },
    { image: '/images/methode/03-construction.jpg', title: 'Construction', text: 'Fondations, gros œuvre et second œuvre par nos équipes.' },
    { image: '/images/methode/04-livraison.jpg', title: 'Finitions & livraison', text: 'Carrelage, peinture, plomberie, électricité, puis remise des clés.' },
  ],
}
