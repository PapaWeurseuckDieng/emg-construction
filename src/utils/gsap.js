/* =====================================================================
   Point d'entrée unique de GSAP : on enregistre les plugins une seule
   fois ici, puis on importe { gsap, ScrollTrigger, useGSAP } depuis ce
   fichier partout dans le projet.
   ===================================================================== */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Valeurs par défaut harmonisées pour tout le site
gsap.defaults({ ease: 'expo.out', duration: 1.1 })

export { gsap, ScrollTrigger, useGSAP }
