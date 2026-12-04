import type { Localized } from '@/data/cases/types'
import { useLanguage } from '@/contexts/LanguageContext'
import { loc } from '@/lib/i18n'
import { cn } from '@/lib/utils'

interface RoleChipsProps {
  items: (string | Localized)[]
  max?: number
  className?: string
}

/** Lista de chips (papéis ou stack). Quebra linha quando falta espaço. */
export function RoleChips({ items, max, className }: RoleChipsProps) {
  const { language } = useLanguage()
  const visible = max ? items.slice(0, max) : items
  if (visible.length === 0) return null

  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {visible.map(item => {
        const text = loc(item, language)
        return (
          <li
            key={text}
            className="border border-border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground/85"
          >
            {text}
          </li>
        )
      })}
    </ul>
  )
}
