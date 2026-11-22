import type { Kpi } from '@/data/cases/types'
import { useLanguage } from '@/contexts/LanguageContext'
import { resolveKpiValue } from '@/lib/stats'
import { cn } from '@/lib/utils'
import { Surface } from '@/components/ui/Surface'

const COLUMNS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-4',
}

const SIZES = {
  sm: { cell: 'px-3 py-2.5', value: 'text-xl', label: 'text-[10px]' },
  md: { cell: 'px-4 py-3.5', value: 'text-3xl', label: 'text-[11px]' },
  lg: { cell: 'px-5 py-4 md:py-5', value: 'text-4xl md:text-5xl', label: 'text-xs' },
}

interface KpiStripProps {
  kpis: Kpi[]
  size?: keyof typeof SIZES
  max?: number
  className?: string
}

/** Faixa de números. KPI sem valor resolvido não aparece; sem nenhum, a faixa não renderiza. */
export function KpiStrip({ kpis, size = 'md', max = 4, className }: KpiStripProps) {
  const { language } = useLanguage()
  const items = kpis
    .map(kpi => ({ label: kpi.label[language], value: resolveKpiValue(kpi, language) }))
    .filter((item): item is { label: string; value: string } => item.value !== undefined)
    .slice(0, max)

  if (items.length === 0) return null
  const s = SIZES[size]

  return (
    <Surface className={cn('overflow-hidden', className)}>
      <dl className={cn('-mt-px -ml-px grid', COLUMNS[items.length])}>
        {items.map(item => (
          <div
            key={item.label}
            className={cn('flex flex-col-reverse justify-end gap-1 border-t border-l border-border', s.cell)}
          >
            <dt className={cn('font-mono uppercase leading-snug tracking-wider text-muted-foreground', s.label)}>
              {/* Palavras com hífen (ex.: SEEC-RN) não quebram no meio. */}
              {item.label.split(/(\S+-\S+)/).map((part, i) =>
                part.includes('-') ? (
                  <span key={i} className="whitespace-nowrap">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </dt>
            <dd className={cn('font-serif font-bold leading-none tracking-tight text-foreground tabular-nums', s.value)}>
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </Surface>
  )
}
