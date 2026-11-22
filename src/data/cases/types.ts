// Modelo de dados dos cases. Arquivos de case são dados puros (sem imports do Vite)
// para que `scripts/validate-content.ts` consiga carregá-los com `tsx`.

export type Localized = { pt: string; en: string }
export type CaseGroup = 'destaque' | 'seec' | 'cmv' | 'outros'

/**
 * `stat` referencia uma chave de `src/data/stats.json` no formato `<repoKey>.<campo>`,
 * `system.<sistema>.<campo>`, `group.<grupo>.<campo>` ou `total.<campo>`.
 * `value` é usado quando o KPI é manual.
 */
export type Kpi = { label: Localized; stat?: string; value?: string }
export type Decision = { title: Localized; detail: Localized }

/** `src` é relativo a `src/assets/projetos/` (ex.: `semaforo-env/demo.gif`). */
export type Media = { type: 'gif' | 'image' | 'video'; src?: string; alt: Localized; mock: boolean }

/** `label` aceita string para termos iguais nos dois idiomas (ex.: "Token", "Kanban"). */
export type FlowStep = { label: string | Localized; note?: Localized }

export type Case = {
  id: string
  group: CaseGroup
  published: boolean
  order: number
  /** String quando o nome é igual nos dois idiomas (ex.: "Catálogo Fácil"); `Localized` quando tem descrição. */
  title: string | Localized
  tagline: Localized
  status: Localized
  links?: { url?: string; github?: string; marketplace?: string }
  repos: string[]
  kpis: Kpi[]
  roles: Localized[]
  decisions: Decision[]
  flow?: FlowStep[]
  media: Media[]
  stack: string[]
  deepDive?: Localized
  acknowledgments?: { name: string; github: string; text: Localized }
}
