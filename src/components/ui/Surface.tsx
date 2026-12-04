import { createContext, useContext, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/**
 * Único ponto que define fundo, borda e raio de card.
 *
 * Material: vidro fosco (liquid glass). O fundo translúcido deixa passar a luz de
 * `Ambient`, o blur e a saturação tratam o que fica atrás, e a linha clara no topo
 * faz o reflexo da borda.
 *
 * Contraste: a tinta do vidro tem a mesma luminância do card opaco de antes. Não clareie
 * o fundo (mais opacidade de `card`, reflexo em gradiente): o terracota em texto pequeno
 * dentro dos cards já está no limite de AA.
 *
 * Uma Surface dentro de outra vira um poço, sem blur: o backdrop-filter aninhado só
 * enxerga o conteúdo do card pai e ainda pesa na renderização.
 */
export type SurfaceVariant = 'solid' | 'raised'

const VARIANTS: Record<SurfaceVariant, string> = {
  /** Card no fluxo da página, sobre a luz ambiente. */
  solid:
    'border-foreground/10 bg-card/35 backdrop-blur-md shadow-[inset_0_1px_0_0_hsl(var(--foreground)/0.07)]',
  /**
   * Card flutuante (fica sobre qualquer conteúdo, inclusive capturas claras).
   * Precisa de pelo menos 90% de opacidade para o texto manter AA.
   */
  raised:
    'border-foreground/[0.12] bg-card/90 backdrop-blur-xl shadow-[inset_0_1px_0_0_hsl(var(--foreground)/0.09),0_16px_40px_-18px_rgba(0,0,0,0.8)] reduce-transparency:bg-card',
}

/** Saturação do que está atrás: a brasa de `Ambient` aparece mais quente através do vidro. */
const GLASS = 'backdrop-saturate-150'

/**
 * prefers-reduced-transparency: sem blur e sem luz ambiente (`Ambient` some). O `solid`
 * fica igual ao card opaco antigo, porque atrás dele só resta o fundo liso.
 */
const OPAQUE = 'reduce-transparency:backdrop-filter-none'

/** Poço dentro de outro card: sem blur, um tom abaixo do vidro. */
const NESTED = 'border-foreground/[0.08] bg-background/35'

const InsideSurface = createContext(false)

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
  children,
  ...rest
}: SurfaceProps) {
  const nested = useContext(InsideSurface)

  return (
    <Tag
      className={cn(
        'rounded-lg border',
        nested ? NESTED : [VARIANTS[variant], GLASS, OPAQUE],
        interactive &&
          'transition-colors duration-300 hover:border-primary/40 has-[a:focus-visible]:border-primary has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-primary',
        accent && 'border-l-primary/70',
        className,
      )}
      {...rest}
    >
      <InsideSurface.Provider value={true}>{children}</InsideSurface.Provider>
    </Tag>
  )
}
