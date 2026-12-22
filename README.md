# EMG Construction — Site vitrine

React 19 · Vite · Tailwind CSS v4 · GSAP · React Router · Lucide.
Aucun backend : tous les contenus sont dans `src/data/`.

## Démarrer

```bash
npm install
npm run dev       # serveur de développement
npm run build     # build de production dans dist/
npm run preview   # tester le build
```

## Déploiement Vercel

Importer le dépôt GitHub dans Vercel : le framework Vite est détecté
automatiquement (build : `npm run build`, dossier : `dist`). `vercel.json` gère
les routes (rafraîchir `/realisations` fonctionne) et le cache des médias.
Chaque `git push` sur `main` redéploie le site.

## SEO

- Adresse publique du site : `VITE_SITE_URL` dans `.env` (à changer en cas de
  nom de domaine, ex. `https://www.emgconstruction.sn`).
- `index.html` : balises par défaut, partage (image `public/og-image.jpg`) et
  fiche entreprise Google (données structurées `GeneralContractor`).
- Chaque page déclare titre, description et lien canonique via `<Seo />`.
- `sitemap.xml` et `robots.txt` sont générés à chaque build (`vite.config.js`),
  avec toutes les fiches projets.

## Modifier les contenus

| Fichier | Contenu |
|---|---|
| `src/data/company.js` | Nom, slogan, contacts, engagements, chiffres clés, mot du directeur, À propos |
| `src/data/services.js` | Domaines d'expertise (image, crédit photo éventuel) |
| `src/data/projects.js` | Portfolio (statuts `completed` / `ongoing` / `upcoming`) |
| `src/data/navigation.js` | Menu principal |

## Médias

- Projets : `public/images/projets/<slug>/01.jpg` (+ galerie), vidéos dans `public/videos/`
- Vidéo de fond de l'accueil : `public/videos/accueil-fond.mp4`
- Photo du directeur : `public/images/equipe/directeur.jpg`
- Originaux reçus (non publiés, hors Git) : `medias-sources/`

Un chemin déclaré dans les données mais sans fichier affiche automatiquement un
visuel « plan d'architecte » : le site ne casse jamais.
