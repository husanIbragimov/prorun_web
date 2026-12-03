import { ChevronLeft, ChevronRight, XIcon } from 'lucide-react'
import type { KeyboardEvent } from 'react'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from '@/shared/ui/dialog'
import { Dialog as DialogPrimitive } from 'radix-ui'

export interface LightboxImage {
  src: string
  alt: string
}

interface ImageLightboxProps {
  images: LightboxImage[]
  /** Ochiq rasm indeksi; `null` — yopiq */
  index: number | null
  onIndexChange: (index: number | null) => void
}

/** Rasmni yangi oynaga chiqarmasdan, sahifaning o'zida kattalashtirib ko'rsatadi (galereya: ← → tugmalari) */
export function ImageLightbox({ images, index, onIndexChange }: ImageLightboxProps) {
  const t = useT().common
  const image = index === null ? undefined : images[index]
  const hasMany = images.length > 1

  const go = (step: number) => {
    if (index === null) return
    onIndexChange((index + step + images.length) % images.length)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (!hasMany) return
    if (event.key === 'ArrowLeft') go(-1)
    if (event.key === 'ArrowRight') go(1)
  }

  return (
    <Dialog open={Boolean(image)} onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogPortal>
        <DialogOverlay className="bg-ink/90" />
        <DialogPrimitive.Content
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:p-16"
          // Rasmdan tashqariga bosilganda yopiladi
          onClick={(event) => event.target === event.currentTarget && onIndexChange(null)}
        >
          <DialogTitle className="sr-only">{image?.alt || t.openImage}</DialogTitle>
          <DialogDescription className="sr-only">
            {index !== null && hasMany ? t.imageCounter(index + 1, images.length) : ''}
          </DialogDescription>

          {image && <img src={image.src} alt={image.alt} className="max-h-full max-w-full rounded-xl object-contain" />}

          <DialogClose asChild>
            <Button variant="dark" size="icon" className="absolute top-4 right-4" aria-label={t.close}>
              <XIcon aria-hidden />
            </Button>
          </DialogClose>

          {hasMany && index !== null && (
            <>
              <Button
                variant="dark"
                size="icon"
                className="absolute top-1/2 left-2 -translate-y-1/2 sm:left-4"
                aria-label={t.previousImage}
                onClick={() => go(-1)}
              >
                <ChevronLeft aria-hidden />
              </Button>
              <Button
                variant="dark"
                size="icon"
                className="absolute top-1/2 right-2 -translate-y-1/2 sm:right-4"
                aria-label={t.nextImage}
                onClick={() => go(1)}
              >
                <ChevronRight aria-hidden />
              </Button>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink px-3 py-1 text-sm font-semibold text-on-ink">
                {t.imageCounter(index + 1, images.length)}
              </span>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
