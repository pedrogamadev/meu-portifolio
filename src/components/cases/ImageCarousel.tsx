import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Surface } from '@/components/ui/Surface'

const LABELS = {
  pt: { prev: 'Imagem anterior', next: 'Próxima imagem', image: 'Imagem' },
  en: { prev: 'Previous image', next: 'Next image', image: 'Image' },
}

const controlClass =
  'absolute top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center border border-border/60 bg-background/70 text-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-primary'

/** Galeria de imagens do projeto (abaixo da mídia principal). */
export function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const { language } = useLanguage()
  const t = LABELS[language]
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  if (images.length === 0) return null

  const go = (step: 1 | -1) => {
    setDirection(step)
    setCurrent(i => (i + step + images.length) % images.length)
  }

  return (
    <Surface className="relative overflow-hidden md:h-[500px]">
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.img
          key={current}
          src={images[current]}
          alt={`${title}: ${t.image.toLowerCase()} ${current + 1} / ${images.length}`}
          loading="lazy"
          className="block w-full object-contain md:h-full"
          custom={direction}
          variants={{
            enter: (dir: number) => ({ x: dir > 0 ? '3%' : '-3%', opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit: (dir: number) => ({ x: dir > 0 ? '-3%' : '3%', opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.22, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label={t.prev} className={`${controlClass} left-3`}>
            <ChevronLeft size={15} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={t.next} className={`${controlClass} right-3`}>
            <ChevronRight size={15} />
          </button>
          <div
            className="absolute bottom-3 right-3 border border-border/40 bg-background/80 px-2 py-0.5 font-mono text-[10px] text-foreground backdrop-blur-sm"
            aria-live="polite"
          >
            {current + 1} / {images.length}
          </div>
        </>
      )}
    </Surface>
  )
}
