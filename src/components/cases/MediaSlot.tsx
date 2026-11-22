import { useReducedMotion } from 'framer-motion'
import { ImageOff } from 'lucide-react'
import type { Media } from '@/data/cases/types'
import { getCaseAsset } from '@/data/projectImages'
import { useLanguage } from '@/contexts/LanguageContext'
import { cn } from '@/lib/utils'
import { Surface } from '@/components/ui/Surface'

const BADGES = {
  pending: { pt: 'Mídia em produção', en: 'Media coming soon' },
  mock: { pt: 'Dados fictícios', en: 'Mock data' },
}

function Badge({ children }: { children: string }) {
  return (
    <span className="border border-border bg-background/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
      {children}
    </span>
  )
}

interface MediaSlotProps {
  media?: Media
  /** `cover` preenche a caixa (cards); `natural` mostra a mídia inteira (página do case). */
  fit?: 'cover' | 'natural'
  className?: string
}

/** GIF, imagem ou vídeo do case. Sem `src`, mostra um placeholder com o `alt`. */
export function MediaSlot({ media, fit = 'natural', className }: MediaSlotProps) {
  const { language } = useLanguage()
  const reduceMotion = useReducedMotion()
  const url = getCaseAsset(media?.src)
  const alt = media?.alt[language] ?? ''

  const badges = (
    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
      {!url && <Badge>{BADGES.pending[language]}</Badge>}
      {media?.mock && <Badge>{BADGES.mock[language]}</Badge>}
    </div>
  )

  if (!url) {
    return (
      <Surface
        as="figure"
        className={cn(
          'relative flex flex-col items-center justify-center gap-3 border-dashed px-6 py-10 text-center',
          fit === 'cover' ? 'h-full min-h-48' : 'min-h-48 md:min-h-56',
          className,
        )}
      >
        {badges}
        <ImageOff size={22} className="text-muted-foreground" aria-hidden="true" />
        {alt && <figcaption className="max-w-sm text-sm text-muted-foreground">{alt}</figcaption>}
      </Surface>
    )
  }

  const mediaClass = cn('block w-full', fit === 'cover' ? 'h-full object-cover object-top' : 'h-auto')

  return (
    <Surface as="figure" className={cn('relative overflow-hidden', fit === 'cover' && 'h-full', className)}>
      {media?.type === 'video' ? (
        <video
          src={url}
          className={mediaClass}
          aria-label={alt}
          muted
          loop
          playsInline
          autoPlay={!reduceMotion}
          controls={!!reduceMotion}
        />
      ) : (
        <img src={url} alt={alt} loading="lazy" className={mediaClass} />
      )}
      {badges}
    </Surface>
  )
}
