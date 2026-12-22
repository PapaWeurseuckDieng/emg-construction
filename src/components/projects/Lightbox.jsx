/* =====================================================================
   Lightbox — affichage plein écran d'une galerie.
   Clavier : ← → pour naviguer, Échap pour fermer. Glisser sur mobile.
   ===================================================================== */
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function Lightbox({ items, index, onClose, onChange }) {
  const touch = useRef(null)
  const count = items.length
  const go = (d) => onChange((index + d + count) % count)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  })

  const item = items[index]
  if (!item) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galerie photo"
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0)
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-sm">
        <span className="font-mono text-steel-400">{index + 1} / {count}</span>
        <button type="button" onClick={onClose} className="grid size-11 place-items-center hover:text-brand-300" aria-label="Fermer">
          <X className="size-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
        <img
          key={item.src}
          src={item.src}
          alt={item.caption || ''}
          className="max-h-full max-w-full object-contain"
          onClick={(e) => e.stopPropagation()}
        />
        {count > 1 && (
          <>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(-1) }} className="absolute left-2 grid size-12 place-items-center bg-white/10 hover:bg-brand-500 sm:left-6" aria-label="Photo précédente">
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(1) }} className="absolute right-2 grid size-12 place-items-center bg-white/10 hover:bg-brand-500 sm:right-6" aria-label="Photo suivante">
              <ChevronRight className="size-6" />
            </button>
          </>
        )}
      </div>

      <p className="min-h-14 px-5 py-4 text-center text-sm text-steel-300">{item.caption}</p>
    </div>,
    document.body,
  )
}
