/* =====================================================================
   Détection des capacités de l'appareil, pour adapter la 3D :
     - 'none' : WebGL indisponible → visuel de remplacement (SVG)
     - 'low'  : mobile / appareil modeste → scène allégée
     - 'high' : ordinateur performant → scène complète

   Test : forcer un niveau en ajoutant ?3d=high, ?3d=low ou ?3d=off
   à l'adresse (ex. http://localhost:5173/?3d=off pour voir le repli).
   ===================================================================== */

/** Vérifie si le navigateur sait créer un contexte WebGL. */
export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/** L'utilisateur a-t-il demandé à réduire les animations ? */
export function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

/** Renvoie le niveau de performance estimé de l'appareil. */
export function getPerformanceTier() {
  if (typeof window === 'undefined' || !hasWebGL()) return 'none'

  // Forçage manuel via l'URL (utile pour tester)
  const forced = new URLSearchParams(window.location.search).get('3d')
  if (forced === 'off') return 'none'
  if (forced === 'high' || forced === 'low') return forced

  const nav = navigator
  const memory = nav.deviceMemory ?? 8 // Go de RAM (Chrome/Android uniquement)
  const cores = nav.hardwareConcurrency ?? 8
  const saveData = nav.connection?.saveData === true // mode "économie de données"
  const smallScreen = window.matchMedia('(max-width: 767px)').matches

  if (saveData || memory <= 4 || cores <= 4 || smallScreen) return 'low'
  return 'high'
}
