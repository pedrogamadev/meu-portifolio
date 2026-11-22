import type { Localized } from '@/data/cases/types'

export type Language = 'pt' | 'en'

/** Texto no idioma ativo. Strings simples (termos iguais nos dois idiomas) passam direto. */
export function loc(value: string | Localized, language: Language): string {
  return typeof value === 'string' ? value : value[language]
}

export const localeOf = (language: Language) => (language === 'pt' ? 'pt-BR' : 'en-US')
