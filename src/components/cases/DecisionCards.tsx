import type { Decision } from '@/data/cases/types'
import { useLanguage } from '@/contexts/LanguageContext'
import { Surface } from '@/components/ui/Surface'
import { InlineText } from './RichText'

/** Até 3 decisões técnicas: título + detalhe. */
export function DecisionCards({ decisions }: { decisions: Decision[] }) {
  const { language } = useLanguage()
  const visible = decisions.slice(0, 3)
  if (visible.length === 0) return null

  return (
    <ol className="grid gap-3 md:grid-cols-3">
      {visible.map((decision, i) => (
        <Surface as="li" key={decision.title.pt} className="flex flex-col gap-2 p-5">
          <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="text-base font-semibold leading-snug text-foreground">
            <InlineText text={decision.title[language]} />
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <InlineText text={decision.detail[language]} />
          </p>
        </Surface>
      ))}
    </ol>
  )
}
