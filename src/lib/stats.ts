import stats from '@/data/stats.json'
import type { Kpi } from '@/data/cases/types'
import { localeOf, type Language } from './i18n'

/** Resolve uma chave como `cardapio-app.migrations` ou `system.sgc.commits` em `stats.json`. */
export function resolveStat(key: string): number | undefined {
  const value = key.split('.').reduce<unknown>(
    (node, part) =>
      node !== null && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined,
    stats,
  )
  return typeof value === 'number' ? value : undefined
}

/** Valor exibido do KPI no idioma ativo, ou `undefined` quando não há valor resolvido. */
export function resolveKpiValue(kpi: Kpi, language: Language): string | undefined {
  const format = (n: number) => new Intl.NumberFormat(localeOf(language)).format(n)

  if (kpi.stat) {
    const n = resolveStat(kpi.stat)
    return n === undefined ? undefined : format(n)
  }
  if (kpi.value === undefined || kpi.value.trim() === '') return undefined
  const numeric = Number(kpi.value)
  return Number.isFinite(numeric) ? format(numeric) : kpi.value
}
