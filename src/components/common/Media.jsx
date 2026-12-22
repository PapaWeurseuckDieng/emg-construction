/* =====================================================================
   Media — image optimisée avec repli automatique.
     - chargement différé (loading="lazy") sauf si priority
     - si le fichier n'existe pas encore (ou src vide), affiche le visuel
       ArchitecturalPlaceholder : on peut donc déclarer les chemins des
       photos dans les données AVANT de les avoir déposées.
   ===================================================================== */
import { useState } from 'react'
import ArchitecturalPlaceholder from './ArchitecturalPlaceholder'

export default function Media({ src, alt = '', seed = 1, priority = false, className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(!src)

  return (
    <div className={`relative overflow-hidden bg-brand-900 ${className}`}>
      {failed ? (
        <ArchitecturalPlaceholder seed={seed} label={alt ? `${alt} — photo à venir` : 'Photo à venir'} />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}
