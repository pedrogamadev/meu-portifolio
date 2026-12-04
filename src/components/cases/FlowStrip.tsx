import { Fragment } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import type { FlowStep } from '@/data/cases/types'
import { useLanguage } from '@/contexts/LanguageContext'
import { loc } from '@/lib/i18n'
import { Surface } from '@/components/ui/Surface'

/** Passos em linha com seta entre eles; abaixo de 640px vira coluna. */
export function FlowStrip({ steps }: { steps: FlowStep[] }) {
  const { language } = useLanguage()
  if (steps.length === 0) return null

  return (
    <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      {steps.map((step, i) => (
        <Fragment key={i}>
          <Surface as="li" className="flex items-baseline gap-2 px-3 py-2 sm:flex-col sm:gap-0.5">
            <span className="font-mono text-[10px] text-muted-foreground" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="text-sm font-semibold leading-snug text-foreground">{loc(step.label, language)}</span>
            {step.note && (
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {step.note[language]}
              </span>
            )}
          </Surface>
          {i < steps.length - 1 && (
            <li aria-hidden="true" className="flex justify-center text-muted-foreground">
              <ArrowDown size={14} className="sm:hidden" />
              <ArrowRight size={14} className="hidden sm:block" />
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  )
}
