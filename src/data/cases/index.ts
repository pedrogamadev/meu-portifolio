import type { Case, CaseGroup } from './types'
import { catalogofacil } from './catalogofacil'
import { norteia } from './norteia'
import { curriculoclaro } from './curriculoclaro'
import { semaforoEnv } from './semaforo-env'
import { rainbowPixel } from './rainbow-pixel'
import { seecSso } from './seec-sso'
import { seecSgc } from './seec-sgc'
import { seecOraculo } from './seec-oraculo'
import { seecControle } from './seec-controle'
import { seecFee } from './seec-fee'
import { cmvFinanceiro } from './cmv-financeiro'
import { cmvCatalogo } from './cmv-catalogo'
import { cmvGestaoEntrega } from './cmv-gestao-entrega'

const GROUP_ORDER: CaseGroup[] = ['destaque', 'seec', 'cmv', 'outros']

/** Todos os cases (publicados ou não), ordenados por grupo e `order`. */
export const cases: Case[] = [
  catalogofacil,
  seecSso,
  seecSgc,
  seecOraculo,
  seecControle,
  seecFee,
  semaforoEnv,
  rainbowPixel,
  norteia,
  curriculoclaro,
  cmvFinanceiro,
  cmvCatalogo,
  cmvGestaoEntrega,
].sort(
  (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) || a.order - b.order,
)

/** Cases publicados, opcionalmente filtrados por grupo. Case não publicado nunca sai daqui. */
export function getPublishedCases(group?: CaseGroup): Case[] {
  return cases.filter(c => c.published && (!group || c.group === group))
}

/** Case publicado pelo id. Case não publicado retorna `undefined` (a rota cai em NotFound). */
export function getCase(id: string | undefined): Case | undefined {
  return cases.find(c => c.id === id && c.published)
}

export type { Case, CaseGroup } from './types'
