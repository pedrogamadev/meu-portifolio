import type { ReactNode } from 'react'
import { getPublishedCases } from '@/data/cases'
import { Section } from '../layout/Section'
import { useLanguage } from '../../contexts/LanguageContext'
import { CaseCard } from '@/components/cases/CaseCard'
import { SeecEcosystemMap } from '@/components/cases/SeecEcosystemMap'

const COPY = {
  pt: {
    eyebrow: 'Projetos',
    title: 'Projetos em destaque',
    intro: 'Cases com os números dos repositórios: o que construí, que decisões tomei e onde está rodando.',
    seecEyebrow: 'Ecossistema SEEC-RN',
    seecTitle: 'Sistemas internos da Secretaria de Educação',
    seecText: (n: number) =>
      `${n} sistemas em que trabalho na SEEC-RN, quatro deles integrados pelo login central. Abra um sistema para ver o case.`,
    othersEyebrow: 'Outros projetos',
    othersTitle: 'Extensões, jogos e produtos paralelos',
    cmvEyebrow: 'CMV Atacado',
    cmvTitle: 'Sistemas de varejo e distribuição',
  },
  en: {
    eyebrow: 'Projects',
    title: 'Featured projects',
    intro: 'Cases backed by repository numbers: what I built, which decisions I made and where it runs.',
    seecEyebrow: 'SEEC-RN ecosystem',
    seecTitle: "Internal systems at the state's Education Secretariat",
    seecText: (n: number) =>
      `${n} systems I work on at SEEC-RN, four of them integrated through the central login. Open a system to see its case.`,
    othersEyebrow: 'Other projects',
    othersTitle: 'Extensions, games and side products',
    cmvEyebrow: 'CMV Atacado',
    cmvTitle: 'Retail and distribution systems',
  },
}

function BlockHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 space-y-2">
      <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{eyebrow}</p>
      <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h3>
      {children && <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{children}</p>}
    </div>
  )
}

export function Projects() {
  const { language } = useLanguage()
  const t = COPY[language]
  const featured = getPublishedCases('destaque')
  const seec = getPublishedCases('seec')
  const others = getPublishedCases('outros')
  const cmv = getPublishedCases('cmv')

  return (
    <Section id="projects">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="shrink-0 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">{t.eyebrow}</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{t.title}</h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground md:pb-1">{t.intro}</p>
      </div>

      {featured.map(item => (
        <CaseCard key={item.id} item={item} size="lg" />
      ))}

      {seec.length > 0 && (
        <div id="seec" className="mt-20 scroll-mt-24">
          <BlockHeader eyebrow={t.seecEyebrow} title={t.seecTitle}>
            {t.seecText(seec.length)}
          </BlockHeader>
          <SeecEcosystemMap />
        </div>
      )}

      {others.length > 0 && (
        <div className="mt-20">
          <BlockHeader eyebrow={t.othersEyebrow} title={t.othersTitle} />
          <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {others.map(item => (
              <li key={item.id}>
                <CaseCard item={item} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {cmv.length > 0 && (
        <div className="mt-20">
          <BlockHeader eyebrow={t.cmvEyebrow} title={t.cmvTitle} />
          <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {cmv.map(item => (
              <li key={item.id}>
                <CaseCard item={item} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}
