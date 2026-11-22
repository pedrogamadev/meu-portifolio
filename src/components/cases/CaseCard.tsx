import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Case } from '@/data/cases/types'
import { useLanguage } from '@/contexts/LanguageContext'
import { cn } from '@/lib/utils'
import { loc } from '@/lib/i18n'
import { Surface } from '@/components/ui/Surface'
import { KpiStrip } from './KpiStrip'
import { RoleChips } from './RoleChips'
import { MediaSlot } from './MediaSlot'
import { CaseStatus } from './CaseStatus'
import { InlineText } from './RichText'

const LABELS = {
  open: { pt: 'Ver case', en: 'View case' },
  featured: { pt: 'Destaque', en: 'Featured' },
}

interface CaseCardProps {
  item: Case
  /** `lg` mostra a mídia principal ao lado; `sm` é compacto, sem mídia. */
  size?: 'lg' | 'sm'
  /** Linha extra abaixo do conteúdo (ex.: "Conecta com: ..."). */
  footnote?: ReactNode
  className?: string
}

export function CaseCard({ item, size = 'sm', footnote, className }: CaseCardProps) {
  const { language } = useLanguage()
  const large = size === 'lg'

  return (
    <Surface
      as="article"
      interactive
      className={cn('group/card relative flex h-full flex-col overflow-hidden', large && 'md:flex-row', className)}
    >
      {large && (
        <div className="border-b border-border md:w-[52%] md:shrink-0 md:border-b-0 md:border-r">
          <MediaSlot media={item.media[0]} fit="cover" className="rounded-none border-0" />
        </div>
      )}

      <div className={cn('flex flex-1 flex-col gap-4', large ? 'p-6 md:p-8' : 'p-5')}>
        <div className="flex flex-wrap items-center gap-2">
          {large && (
            <span className="border border-primary/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-foreground">
              {LABELS.featured[language]}
            </span>
          )}
          <CaseStatus status={item.status[language]} />
        </div>

        <div className="space-y-2">
          <h3 className={cn('font-bold leading-snug tracking-tight', large ? 'text-[1.75rem]' : 'text-xl')}>
            {/* Link esticado: o card inteiro é clicável, mas só existe um alvo de foco. */}
            <Link
              to={`/projeto/${item.id}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {loc(item.title, language)}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <InlineText text={item.tagline[language]} />
          </p>
        </div>

        <KpiStrip kpis={item.kpis} size="sm" />
        <RoleChips items={item.roles} max={3} />

        {footnote && <div className="text-xs leading-relaxed text-muted-foreground">{footnote}</div>}

        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-foreground transition-colors group-hover/card:text-primary"
        >
          {LABELS.open[language]}
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5"
          />
        </span>
      </div>
    </Surface>
  )
}
