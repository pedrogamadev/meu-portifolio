import { useId } from 'react'
import { Link } from 'react-router-dom'
import { getCase, getPublishedCases } from '@/data/cases'
import { useLanguage } from '@/contexts/LanguageContext'
import { resolveStat } from '@/lib/stats'
import { localeOf, type Language } from '@/lib/i18n'
import { CaseCard } from './CaseCard'

type NodeId = 'sso' | 'sgc' | 'oraculo' | 'controle' | 'fee' | 'bb'

const VIEW = { width: 860, height: 440 }
const NODE = { width: 132, height: 64 }

type MapNode = { name: string; x: number; y: number; width?: number; external?: boolean }

// Centros dos nós, em coordenadas do viewBox.
const NODES: Record<NodeId, MapNode> = {
  sso: { name: 'SSO', x: 124, y: 232 },
  oraculo: { name: 'Oráculo', x: 344, y: 132 },
  sgc: { name: 'SGC', x: 344, y: 322 },
  controle: { name: 'Controle', x: 534, y: 322 },
  fee: { name: 'FEE', x: 746, y: 132 },
  bb: { name: 'Banco do Brasil', x: 746, y: 322, width: 180, external: true },
}

const widthOf = (node: MapNode) => node.width ?? NODE.width

const EDGES: [NodeId, NodeId][] = [
  ['sso', 'sgc'],
  ['sso', 'oraculo'],
  ['sgc', 'oraculo'],
  ['sgc', 'controle'],
  ['fee', 'bb'],
]

const SSO_BOUNDARY = { x: 32, y: 56, width: 590, height: 344 }

const COPY = {
  pt: {
    title: 'Ecossistema de sistemas da SEEC-RN',
    desc:
      'SSO, SGC, Oráculo e Controle estão integrados pelo SSO. O SSO autentica o SGC e o Oráculo; o SGC consulta o Oráculo e o Controle. O FEE é separado e se integra ao Banco do Brasil.',
    boundary: 'Integrado pelo SSO',
    external: 'integração externa',
    commits: 'commits',
    open: (name: string, commits: string) => `Abrir case ${name} (${commits} commits)`,
    connects: 'Conecta com',
  },
  en: {
    title: 'SEEC-RN systems ecosystem',
    desc:
      'SSO, SGC, Oráculo and Controle are integrated via SSO. SSO authenticates SGC and Oráculo; SGC queries Oráculo and Controle. FEE is separate and integrates with Banco do Brasil.',
    boundary: 'Integrated via SSO',
    external: 'external integration',
    commits: 'commits',
    open: (name: string, commits: string) => `Open ${name} case (${commits} commits)`,
    connects: 'Connects with',
  },
}

/** Ponto na borda do retângulo do nó, na direção do outro nó. */
function borderPoint(from: MapNode, to: MapNode, gap: number) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const t = Math.min(
    dx === 0 ? Infinity : (widthOf(from) / 2 + gap) / Math.abs(dx),
    dy === 0 ? Infinity : (NODE.height / 2 + gap) / Math.abs(dy),
  )
  return { x: from.x + dx * t, y: from.y + dy * t }
}

function commitsOf(id: NodeId, language: Language) {
  const n = resolveStat(`system.${id}.commits`)
  return n === undefined ? undefined : new Intl.NumberFormat(localeOf(language)).format(n)
}

function neighbours(id: NodeId): string[] {
  return EDGES.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : [])).map(n => NODES[n].name)
}

const pct = (value: number, total: number) => `${(value / total) * 100}%`

export function SeecEcosystemMap() {
  const { language } = useLanguage()
  const t = COPY[language]
  const uid = useId()
  const titleId = `${uid}-title`
  const descId = `${uid}-desc`
  const markerId = `${uid}-arrow`
  const seecCases = getPublishedCases('seec')

  return (
    <>
      {/* ≥ 640px: mapa desenhado à mão */}
      <figure className="relative mx-auto hidden max-w-4xl sm:block">
        <svg
          viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
          role="img"
          aria-labelledby={`${titleId} ${descId}`}
          className="block h-auto w-full"
        >
          <title id={titleId}>{t.title}</title>
          <desc id={descId}>{t.desc}</desc>
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className="fill-muted-foreground" />
            </marker>
          </defs>

          <rect
            {...SSO_BOUNDARY}
            fill="none"
            strokeDasharray="6 6"
            className="stroke-border"
            strokeWidth={1.5}
          />
          <text
            x={SSO_BOUNDARY.x + 16}
            y={SSO_BOUNDARY.y - 14}
            className="fill-muted-foreground font-mono text-[13px] uppercase tracking-widest"
          >
            {t.boundary}
          </text>

          {EDGES.map(([a, b]) => {
            const start = borderPoint(NODES[a], NODES[b], 4)
            const end = borderPoint(NODES[b], NODES[a], 8)
            return (
              <line
                key={`${a}-${b}`}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                className="stroke-muted-foreground"
                strokeWidth={1.5}
                markerEnd={`url(#${markerId})`}
              />
            )
          })}

          {(Object.keys(NODES) as NodeId[]).map(id => {
            const node = NODES[id]
            const commits = commitsOf(id, language)
            return (
              <g key={id}>
                <rect
                  x={node.x - widthOf(node) / 2}
                  y={node.y - NODE.height / 2}
                  width={widthOf(node)}
                  height={NODE.height}
                  className={node.external ? 'fill-background stroke-border' : 'fill-card stroke-muted-foreground'}
                  strokeDasharray={node.external ? '4 4' : undefined}
                  strokeWidth={1.5}
                />
                <text x={node.x} y={node.y - 3} textAnchor="middle" className="fill-foreground font-serif text-[19px] font-bold">
                  {node.name}
                </text>
                <text x={node.x} y={node.y + 19} textAnchor="middle" className="fill-muted-foreground font-mono text-[14px]">
                  {node.external ? t.external : commits ? `${commits} ${t.commits}` : ''}
                </text>
              </g>
            )
          })}
        </svg>

        {/* Links reais sobre os nós: o SVG continua role="img" e os links ficam acessíveis e focáveis. */}
        {(Object.keys(NODES) as NodeId[]).map(id => {
          const node = NODES[id]
          const target = getCase(`seec-${id}`)
          if (node.external || !target) return null
          return (
            <Link
              key={id}
              to={`/projeto/${target.id}`}
              aria-label={t.open(node.name, commitsOf(id, language) ?? '0')}
              className="absolute border-2 border-transparent transition-colors hover:border-primary/60 focus-visible:border-primary focus-visible:outline-none"
              style={{
                left: pct(node.x - widthOf(node) / 2, VIEW.width),
                top: pct(node.y - NODE.height / 2, VIEW.height),
                width: pct(widthOf(node), VIEW.width),
                height: pct(NODE.height, VIEW.height),
              }}
            />
          )
        })}
      </figure>

      {/* < 640px: lista de cases compactos */}
      <ul className="space-y-3 sm:hidden">
        {seecCases.map(item => {
          const id = item.id.replace(/^seec-/, '') as NodeId
          const links = NODES[id] ? neighbours(id) : []
          return (
            <li key={item.id}>
              <CaseCard
                item={item}
                footnote={links.length > 0 && (
                  <>
                    <span className="font-mono uppercase tracking-wider">{t.connects}:</span> {links.join(', ')}
                  </>
                )}
              />
            </li>
          )
        })}
      </ul>
    </>
  )
}
