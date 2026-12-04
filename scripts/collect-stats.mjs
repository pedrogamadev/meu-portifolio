/**
 * Coleta estatísticas dos repositórios irmãos (mesma pasta pai deste repositório)
 * e grava em src/data/stats.json, que é versionado.
 *
 * Uso: `npm run stats` (somente local; a Vercel não acessa os repositórios irmãos,
 * por isso este script NÃO roda no build).
 *
 * Node puro, sem dependências. Compatível com Windows (execFileSync sem shell).
 * A saída não contém e-mails nem nomes: só contagens e meses (YYYY-MM).
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..', '..')
const AUTHOR = 'pedrogamadev|pedrohumbertody|contatoarabelladev|01741824@sempre|PEDRO HUMBERTO|Pedro Gama'
const AGENT = 'noreply@anthropic.com'
const REPOS = {
  'cardapio-app': { path: 'catalogo-facil/cardapio-app', group: 'catalogo' },
  'cardapio-service-ops': { path: 'catalogo-facil/cardapio-service-ops', group: 'catalogo' },
  'sso-api': { path: 'SEEC/SSO/sso-api', group: 'seec', system: 'sso' },
  'sso-app': { path: 'SEEC/SSO/sso-app', group: 'seec', system: 'sso' },
  'sgc-api': { path: 'SEEC/SGC/sgc-api', group: 'seec', system: 'sgc' },
  'sgc-app': { path: 'SEEC/SGC/sgc-app', group: 'seec', system: 'sgc' },
  'oraculo': { path: 'SEEC/faq-suporte-gpd', group: 'seec', system: 'oraculo' },
  'back-controle': { path: 'SEEC/controle/back-controle', group: 'seec', system: 'controle' },
  'front-controle': { path: 'SEEC/controle/novo-front-controle', group: 'seec', system: 'controle' },
  'back-fee': { path: 'SEEC/FEE/back-fee', group: 'seec', system: 'fee' },
  'front-fee': { path: 'SEEC/FEE/front-Fee', group: 'seec', system: 'fee' },
  'rainbow-pixel': { path: 'rainbow-pixel', group: 'outros' },
  'semaforo-env': { path: 'env-profile-switcher', group: 'outros' },
}

const OUTPUT = path.resolve(import.meta.dirname, '..', 'src', 'data', 'stats.json')
const SYSTEM_SUM_FIELDS = ['commits', 'agentCommits', 'prismaModels', 'migrations', 'testFiles']
const GROUP_SUM_FIELDS = ['commits', 'agentCommits']

function git(cwd, args) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

const lines = output => output.split(/\r?\n/).filter(Boolean)

/** `git ls-files -z` evita aspas/escapes em caminhos com acentos. */
const lsFiles = (cwd, ...pathspecs) => git(cwd, ['ls-files', '-z', ...pathspecs]).split('\0').filter(Boolean)

const logBy = (cwd, author, format) =>
  lines(git(cwd, ['log', '--all', '--no-merges', '-E', `--author=${author}`, `--format=${format}`, '--date=format:%Y-%m']))

function monthsBetween(first, last) {
  if (!first || !last) return 0
  const [y1, m1] = first.split('-').map(Number)
  const [y2, m2] = last.split('-').map(Number)
  return (y2 - y1) * 12 + (m2 - m1) + 1
}

function collectRepo(dir) {
  const authorMonths = logBy(dir, AUTHOR, '%ad').sort()
  const firstCommit = authorMonths[0] ?? null
  const lastCommit = authorMonths.at(-1) ?? null
  const files = lsFiles(dir)

  const prismaModels = lsFiles(dir, '*.prisma').reduce((total, file) => {
    const full = path.join(dir, file)
    if (!existsSync(full)) return total
    return total + readFileSync(full, 'utf8').split(/\r?\n/).filter(line => line.startsWith('model ')).length
  }, 0)

  return {
    commits: authorMonths.length,
    agentCommits: logBy(dir, AGENT, '%h').length,
    firstCommit,
    lastCommit,
    months: monthsBetween(firstCommit, lastCommit),
    prismaModels,
    migrations: files.filter(file => file.endsWith('/migration.sql')).length,
    testFiles: files.filter(file => /\.(test|spec)\.(ts|tsx|js)$/.test(file)).length,
    adrs: lsFiles(dir, 'docs/decisoes/*.md').filter(file => path.posix.basename(file) !== 'README.md').length,
    workflows: lsFiles(dir, '.github/workflows/*').length,
  }
}

function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys)
  if (value === null || typeof value !== 'object') return value
  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .map(key => [key, sortKeys(value[key])]),
  )
}

const previous = existsSync(OUTPUT) ? JSON.parse(readFileSync(OUTPUT, 'utf8')) : {}
const repoStats = {}

for (const [key, repo] of Object.entries(REPOS)) {
  const dir = path.join(ROOT, repo.path)
  try {
    if (!existsSync(dir)) throw new Error('pasta não encontrada')
    repoStats[key] = collectRepo(dir)
  } catch (error) {
    const kept = previous[key]
    console.warn(
      `[stats] aviso: ${key} (${repo.path}) indisponível: ${error.message.split('\n')[0]}. ` +
        (kept ? 'Mantendo o valor anterior.' : 'Sem valor anterior; repo ignorado.'),
    )
    if (kept) repoStats[key] = kept
  }
}

const system = {}
const group = {}

for (const [key, stats] of Object.entries(repoStats)) {
  const { group: groupName, system: systemName } = REPOS[key]

  const g = (group[groupName] ??= { repos: 0, ...Object.fromEntries(GROUP_SUM_FIELDS.map(f => [f, 0])) })
  g.repos += 1
  for (const field of GROUP_SUM_FIELDS) g[field] += stats[field]

  if (!systemName) continue
  const s = (system[systemName] ??= {
    ...Object.fromEntries(SYSTEM_SUM_FIELDS.map(f => [f, 0])),
    firstCommit: null,
    lastCommit: null,
  })
  for (const field of SYSTEM_SUM_FIELDS) s[field] += stats[field]
  if (stats.firstCommit && (!s.firstCommit || stats.firstCommit < s.firstCommit)) s.firstCommit = stats.firstCommit
  if (stats.lastCommit && (!s.lastCommit || stats.lastCommit > s.lastCommit)) s.lastCommit = stats.lastCommit
}

for (const s of Object.values(system)) {
  s.months = monthsBetween(s.firstCommit, s.lastCommit)
  delete s.firstCommit
  delete s.lastCommit
}

const seecSystems = new Set(
  Object.keys(repoStats)
    .filter(key => REPOS[key].group === 'seec' && REPOS[key].system)
    .map(key => REPOS[key].system),
)

const output = sortKeys({
  ...repoStats,
  system,
  group,
  total: {
    commits: Object.values(repoStats).reduce((sum, s) => sum + s.commits, 0),
    repos: Object.keys(repoStats).length,
    seecSystems: seecSystems.size,
  },
  generatedAt: new Date().toISOString(),
})

writeFileSync(OUTPUT, `${JSON.stringify(output, null, 2)}\n`)

console.log(`[stats] ${path.relative(process.cwd(), OUTPUT)} atualizado`)
console.table(
  Object.fromEntries(
    [
      ...Object.entries(repoStats),
      ...Object.entries(system).map(([k, v]) => [`system.${k}`, v]),
      ...Object.entries(group).map(([k, v]) => [`group.${k}`, v]),
    ].map(([k, v]) => [k, { commits: v.commits, agent: v.agentCommits, models: v.prismaModels ?? '-', migrations: v.migrations ?? '-', months: v.months ?? '-' }]),
  ),
)
console.log('total:', output.total)
