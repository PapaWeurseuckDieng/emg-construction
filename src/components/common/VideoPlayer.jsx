/* =====================================================================
   VideoPlayer — vidéo avec image d'aperçu et gros bouton lecture.
   La vidéo n'est téléchargée qu'au clic (preload="none") : la page
   reste légère même avec plusieurs vidéos.
   ===================================================================== */
import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

export default function VideoPlayer({ src, poster, title = 'Vidéo', className = '' }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  const start = () => {
    setStarted(true)
    ref.current?.play()
  }

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        className="h-full w-full object-cover"
        aria-label={title}
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-black/60 via-black/10 to-transparent"
          aria-label={`Lire : ${title}`}
        >
          <span className="grid size-20 place-items-center rounded-full bg-brand-500 text-white shadow-2xl transition-transform duration-500 group-hover:scale-110">
            <Play className="ml-1 size-8 fill-current" aria-hidden="true" />
          </span>
          <span className="absolute bottom-5 left-5 right-5 text-left text-sm font-semibold text-white">{title}</span>
        </button>
      )}
    </div>
  )
}
