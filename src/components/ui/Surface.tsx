import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/**
 * Único ponto que define fundo, borda e raio de card.
 * Para trocar o visual dos cards (ex.: liquid glass), altere só este componente.
 */
export type SurfaceVariant = 'solid' | 'raised'

const VARIANTS: Record<SurfaceVariant, string> = {
  solid: 'border-border bg-card/35',
  raised: 'border-border bg-card shadow-[0_12px_32px_-16px_rgba(0,0,0,0.7)]',
}

interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'section' | 'aside' | 'li' | 'figure'
  variant?: SurfaceVariant
  /** Realça a borda no hover e quando um link interno recebe foco por teclado. */
  interactive?: boolean
  /** Borda esquerda em destaque (ex.: experiência atual). */
  accent?: boolean
}

export function Surface({
  as: Tag = 'div',
  variant = 'solid',
  interactive = false,
  accent = false,
  className,
  ...rest
}: SurfaceProps) {
  return (
    <Tag
      className={cn(
        'rounded-lg border',
        VARIANTS[variant],
        interactive &&
          'transition-colors duration-300 hover:border-primary/40 has-[a:focus-visible]:border-primary has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-primary',
        accent && 'border-l-primary/70',
        className,
      )}
      {...rest}
    />
  )
}
