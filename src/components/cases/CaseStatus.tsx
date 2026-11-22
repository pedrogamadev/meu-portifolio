import { cn } from '@/lib/utils'

const LIVE = /^(Em produção|Live|Publicado|Published|Uso interno|Internal use)/i

/** Status do case com um ponto: verde para algo em uso, âmbar para em desenvolvimento. */
export function CaseStatus({ status, className }: { status: string; className?: string }) {
  return (
    <span className={cn('flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground', className)}>
      <span
        aria-hidden="true"
        className={cn('h-1.5 w-1.5 shrink-0 rounded-full', LIVE.test(status) ? 'bg-green-500/80' : 'bg-amber-500/80')}
      />
      {status}
    </span>
  )
}
