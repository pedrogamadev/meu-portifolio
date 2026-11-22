import type { Case } from './types'

// Case oculto. Para publicar: preencher todos os campos PREENCHER e trocar `published` para true.
// Mídia somente com dados fictícios (`mock: true`).
export const cmvFinanceiro: Case = {
  id: 'cmv-financeiro',
  group: 'cmv',
  published: false,
  order: 1,
  title: { pt: 'CMV · Financeiro das lojas', en: 'CMV · Store finances' },
  tagline: { pt: 'PREENCHER', en: 'PREENCHER' },
  status: { pt: 'PREENCHER', en: 'PREENCHER' },
  repos: [],
  kpis: [{ label: { pt: 'PREENCHER', en: 'PREENCHER' }, value: 'PREENCHER' }],
  roles: [{ pt: 'PREENCHER', en: 'PREENCHER' }],
  decisions: [
    {
      title: { pt: 'PREENCHER', en: 'PREENCHER' },
      detail: { pt: 'PREENCHER', en: 'PREENCHER' },
    },
  ],
  media: [{ type: 'image', alt: { pt: 'PREENCHER', en: 'PREENCHER' }, mock: true }],
  stack: ['PREENCHER'],
  deepDive: { pt: 'PREENCHER', en: 'PREENCHER' },
}
