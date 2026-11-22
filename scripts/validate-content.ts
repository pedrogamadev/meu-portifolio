/**
 * Valida o conteúdo dos cases em `src/data/cases/`.
 * Uso: `npm run validate` (roda também antes do build).
 *
 * Falha quando:
 * - um case publicado contém "PREENCHER" em qualquer campo;
 * - algum limite de conteúdo é violado (tagline, KPIs, papéis, decisões);
 * - um `stat` não existe em `src/data/stats.json`;
 * - um case publicado de SEEC ou CMV tem mídia com `mock: false`;
 * - há `id` duplicado;
 * - um texto localizado está sem PT ou sem EN, o grupo é inválido ou o `src` da mídia não existe.
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { cases } from '../src/data/cases/index.ts'
import type { Case, CaseGroup } from '../src/data/cases/types.ts'
import { experience as experiencePt } from '../src/data/pt.ts'
import { experience as experienceEn } from '../src/data/en.ts'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const STATS_PATH = path.join(ROOT, 'src', 'data', 'stats.json')
const ASSETS_DIR = path.join(ROOT, 'src', 'assets', 'projetos')

const PLACEHOLDER = 'PREENCHER'
const LIMITS = {
  tagline: 120,
  kpis: 4,
  roles: 6,
  decisions: 3,
  decisionTitle: 60,
  decisionDetail: 90,
}
const GROUPS: CaseGroup[] = ['destaque', 'seec', 'cmv', 'outros']
const MOCK_ONLY_GROUPS: CaseGroup[] = ['seec', 'cmv']

const errors: string[] = []
const fail = (c: Case, message: string) => errors.push(`[${c.id}] ${message}`)
const length = (text: string) => [...text].length

function loadStats(): unknown {
  if (!existsSync(STATS_PATH)) return undefined
  return JSON.parse(readFileSync(STATS_PATH, 'utf8'))
}

function resolveStat(stats: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>(
    (node, part) =>
      node !== null && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined,
    stats,
  )
}

/** Percorre o valor e devolve todas as strings com o caminho de cada uma. */
function collectStrings(value: unknown, at: string, out: [string, string][] = []): [string, string][] {
  if (typeof value === 'string') out.push([at, value])
  else if (Array.isArray(value)) value.forEach((item, i) => collectStrings(item, `${at}[${i}]`, out))
  else if (value !== null && typeof value === 'object')
    for (const [key, item] of Object.entries(value)) collectStrings(item, at ? `${at}.${key}` : key, out)
  return out
}

/** Encontra objetos { pt, en } e confere se os dois idiomas estão preenchidos. */
function checkLocalized(c: Case, value: unknown, at: string) {
  if (Array.isArray(value)) return value.forEach((item, i) => checkLocalized(c, item, `${at}[${i}]`))
  if (value === null || typeof value !== 'object') return
  const keys = Object.keys(value)
  if (keys.length === 2 && keys.includes('pt') && keys.includes('en')) {
    const { pt, en } = value as { pt: unknown; en: unknown }
    if (typeof pt !== 'string' || !pt.trim()) fail(c, `${at}.pt vazio (todo texto precisa de PT-BR)`)
    if (typeof en !== 'string' || !en.trim()) fail(c, `${at}.en vazio (todo texto precisa de EN)`)
    return
  }
  for (const [key, item] of Object.entries(value)) checkLocalized(c, item, at ? `${at}.${key}` : key)
}

function checkMax(c: Case, label: string, actual: number, max: number, unit: string) {
  if (actual > max) fail(c, `${label} tem ${actual} ${unit} (máximo ${max})`)
}

const stats = loadStats()
const seenIds = new Map<string, number>()

for (const c of cases) {
  seenIds.set(c.id, (seenIds.get(c.id) ?? 0) + 1)

  if (!GROUPS.includes(c.group)) fail(c, `grupo inválido "${c.group}"`)

  checkLocalized(c, c, '')

  if (c.published) {
    for (const [at, text] of collectStrings(c, '')) {
      if (text.includes(PLACEHOLDER)) fail(c, `case publicado com "${PLACEHOLDER}" em ${at}`)
    }
  }

  // Limites de conteúdo (Restrição 10)
  for (const lang of ['pt', 'en'] as const) {
    checkMax(c, `tagline.${lang}`, length(c.tagline[lang]), LIMITS.tagline, 'caracteres')
    c.decisions.forEach((d, i) => {
      checkMax(c, `decisions[${i}].title.${lang}`, length(d.title[lang]), LIMITS.decisionTitle, 'caracteres')
      checkMax(c, `decisions[${i}].detail.${lang}`, length(d.detail[lang]), LIMITS.decisionDetail, 'caracteres')
    })
  }
  checkMax(c, 'kpis', c.kpis.length, LIMITS.kpis, 'itens')
  checkMax(c, 'roles', c.roles.length, LIMITS.roles, 'itens')
  checkMax(c, 'decisions', c.decisions.length, LIMITS.decisions, 'itens')

  // KPIs
  c.kpis.forEach((kpi, i) => {
    if (!kpi.stat && kpi.value === undefined) fail(c, `kpis[${i}] sem "stat" nem "value"`)
    if (!kpi.stat) return
    if (stats === undefined) {
      fail(c, `kpis[${i}].stat "${kpi.stat}" usado, mas src/data/stats.json não existe (rode npm run stats)`)
    } else if (typeof resolveStat(stats, kpi.stat) !== 'number') {
      fail(c, `kpis[${i}].stat "${kpi.stat}" não existe em src/data/stats.json`)
    }
  })

  // Mídia
  c.media.forEach((media, i) => {
    if (c.published && MOCK_ONLY_GROUPS.includes(c.group) && !media.mock) {
      fail(c, `media[${i}] com mock: false num case publicado de ${c.group.toUpperCase()} (só dados fictícios)`)
    }
    if (media.src && !existsSync(path.join(ASSETS_DIR, media.src))) {
      fail(c, `media[${i}].src "${media.src}" não existe em src/assets/projetos/`)
    }
  })
}

for (const [id, count] of seenIds) {
  if (count > 1) errors.push(`[${id}] id duplicado (${count} cases)`)
}

// Experiência publicada não pode ter PREENCHER (ex.: entrada da CMV ainda oculta).
for (const [lang, entries] of [['pt', experiencePt], ['en', experienceEn]] as const) {
  for (const entry of entries) {
    if (entry.published === false) continue
    for (const [at, text] of collectStrings(entry, '')) {
      if (text.includes(PLACEHOLDER)) {
        errors.push(`[experiência ${entry.id} (${lang})] publicada com "${PLACEHOLDER}" em ${at}`)
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`\nvalidate-content: ${errors.length} problema(s) encontrado(s):\n`)
  for (const error of errors) console.error(`  - ${error}`)
  console.error('')
  process.exit(1)
}

const published = cases.filter(c => c.published).length
console.log(`validate-content: ok (${cases.length} cases, ${published} publicados)`)
