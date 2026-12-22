/* Point d'entrée de l'application */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

// Les balises SEO par défaut de index.html servent aux robots qui n'exécutent
// pas JavaScript ; une fois l'application lancée, chaque page fournit les
// siennes (composant Seo) : on retire donc les valeurs par défaut.
document.querySelectorAll('head [data-default]').forEach((el) => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
