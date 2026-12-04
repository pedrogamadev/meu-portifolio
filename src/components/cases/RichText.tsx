import type { ReactNode } from 'react'

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`)/g

/** Texto curto com `código` e **negrito**, sem HTML bruto. */
export function InlineText({ text }: { text: string }) {
  const parts: ReactNode[] = text.split(INLINE).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-medium text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="rounded-sm bg-muted px-1 py-px font-mono text-[0.85em] text-foreground">
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
  return <>{parts}</>
}

/** Texto longo em markdown simples: `## título`, `- item`, parágrafos, **negrito** e `código`. */
export function RichText({ text }: { text: string }) {
  const blocks: ReactNode[] = []
  let list: string[] = []

  const flushList = () => {
    if (list.length === 0) return
    const items = list
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="ml-4 list-disc space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-[0.9375rem] leading-relaxed text-muted-foreground">
            <InlineText text={item} />
          </li>
        ))}
      </ul>,
    )
    list = []
  }

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    if (line.startsWith('- ')) {
      list.push(line.slice(2))
      continue
    }
    flushList()
    if (!line) continue
    if (line.startsWith('## ')) {
      blocks.push(
        <h3 key={blocks.length} className="mt-8 mb-2 text-[15px] font-semibold text-foreground">
          {line.slice(3)}
        </h3>,
      )
    } else {
      blocks.push(
        <p key={blocks.length} className="text-[0.9375rem] leading-relaxed text-muted-foreground">
          <InlineText text={line} />
        </p>,
      )
    }
  }
  flushList()

  return <div className="space-y-4">{blocks}</div>
}
