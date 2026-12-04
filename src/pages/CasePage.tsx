import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, ChevronDown, Github, Puzzle } from 'lucide-react'
import { getCase } from '@/data/cases'
import type { CaseGroup, Localized } from '@/data/cases/types'
import { getCaseAsset, getProjectImages } from '@/data/projectImages'
import { useLanguage } from '@/contexts/LanguageContext'
import { useDocumentMeta } from '@/lib/useDocumentMeta'
import { loc } from '@/lib/i18n'
import { Surface } from '@/components/ui/Surface'
import { KpiStrip } from '@/components/cases/KpiStrip'
import { RoleChips } from '@/components/cases/RoleChips'
import { MediaSlot } from '@/components/cases/MediaSlot'
import { FlowStrip } from '@/components/cases/FlowStrip'
import { DecisionCards } from '@/components/cases/DecisionCards'
import { ImageCarousel } from '@/components/cases/ImageCarousel'
import { RichText, InlineText } from '@/components/cases/RichText'
import { CaseStatus } from '@/components/cases/CaseStatus'
import { NotFound } from './NotFound'

const GROUP_LABEL: Record<CaseGroup, Localized> = {
  destaque: { pt: 'Projeto em destaque', en: 'Featured project' },
  seec: { pt: 'Ecossistema SEEC-RN', en: 'SEEC-RN ecosystem' },
  cmv: { pt: 'CMV Atacado', en: 'CMV Atacado' },
  outros: { pt: 'Outros projetos', en: 'Other projects' },
}

const COPY = {
  pt: {
    back: 'Voltar',
    live: 'Ver em produção',
    github: 'Código no GitHub',
    marketplace: 'VS Code Marketplace',
    role: 'Meu papel',
    gallery: 'Galeria',
    flow: 'Fluxo',
    decisions: 'Decisões',
    stack: 'Stack',
    deepDive: 'Ler mais sobre o projeto',
    thanks: 'Agradecimentos especiais',
  },
  en: {
    back: 'Back',
    live: 'View live',
    github: 'Code on GitHub',
    marketplace: 'VS Code Marketplace',
    role: 'My role',
    gallery: 'Gallery',
    flow: 'Flow',
    decisions: 'Decisions',
    stack: 'Stack',
    deepDive: 'Read more about the project',
    thanks: 'Special acknowledgments',
  },
}

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay },
})

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-mono text-[10px] uppercase tracking-widest text-primary">{title}</h2>
      {children}
    </section>
  )
}

function ExternalButton({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {icon}
      {children}
      <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

export function CasePage() {
  const { id } = useParams<{ id: string }>()
  const { language } = useLanguage()
  const t = COPY[language]
  const item = getCase(id)
  const navigate = useNavigate()

  const { scrollY } = useScroll()
  const [isScrollingDown, setIsScrollingDown] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useMotionValueEvent(scrollY, 'change', latest => {
    const previous = scrollY.getPrevious()
    setIsScrollingDown(previous !== undefined && latest > previous && latest > 100)
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const title = item ? loc(item.title, language) : undefined
  useDocumentMeta(title && `${title} · Pedro Gama`, item?.tagline[language].replace(/`/g, ''))

  if (!item || !title) return <NotFound />

  const mainMedia = item.media[0]
  const mediaUrls = new Set(item.media.map(m => getCaseAsset(m.src)).filter(Boolean))
  const gallery = getProjectImages(item.id).filter(url => !mediaUrls.has(url))
  const backTo = item.group === 'seec' ? '/#seec' : '/#projects'

  return (
    <main className="relative min-h-screen">
      {/* Botão voltar fixo */}
      <motion.a
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        href={backTo}
        onClick={e => {
          e.preventDefault()
          navigate(backTo)
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={t.back}
        className="fixed right-5 top-24 z-50 flex h-9 items-center justify-center overflow-hidden rounded-full bg-primary text-background shadow-lg transition-transform hover:scale-105 md:right-8 md:top-28"
      >
        <div className="flex h-full items-center px-4">
          <ArrowLeft size={14} className="shrink-0" />
          <AnimatePresence initial={false}>
            {(!isScrollingDown || isHovered) && (
              <motion.span
                initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                animate={{ width: 'auto', opacity: 1, marginLeft: 8 }}
                exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-widest"
              >
                {t.back}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.a>

      <article className="mx-auto max-w-5xl space-y-14 px-6 pb-24 pt-32">
        {/* Cabeçalho */}
        <motion.header {...fadeIn(0.05)} className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
              {GROUP_LABEL[item.group][language]}
            </span>
            <CaseStatus status={item.status[language]} />
          </div>
          <h1 className="text-5xl font-bold leading-none tracking-tight md:text-6xl">{title}</h1>
          <p className="max-w-3xl font-serif text-xl italic leading-relaxed text-muted-foreground md:text-2xl">
            <InlineText text={item.tagline[language]} />
          </p>
          {item.links && (
            <div className="flex flex-wrap gap-3 pt-2">
              {item.links.url && (
                <ExternalButton href={item.links.url} icon={null}>
                  {t.live}
                </ExternalButton>
              )}
              {item.links.marketplace && (
                <ExternalButton href={item.links.marketplace} icon={<Puzzle size={13} />}>
                  {t.marketplace}
                </ExternalButton>
              )}
              {item.links.github && (
                <ExternalButton href={item.links.github} icon={<Github size={13} />}>
                  {t.github}
                </ExternalButton>
              )}
            </div>
          )}
        </motion.header>

        <motion.div {...fadeIn(0.1)} className="space-y-8">
          <KpiStrip kpis={item.kpis} size="lg" />
          {item.roles.length > 0 && (
            <Block title={t.role}>
              <RoleChips items={item.roles} />
            </Block>
          )}
        </motion.div>

        <motion.div {...fadeIn(0.15)} className="space-y-4">
          <MediaSlot media={mainMedia} />
          {gallery.length > 0 && (
            <Block title={t.gallery}>
              <ImageCarousel images={gallery} title={title} />
            </Block>
          )}
        </motion.div>

        {item.flow && item.flow.length > 0 && (
          <Block title={t.flow}>
            <FlowStrip steps={item.flow} />
          </Block>
        )}

        {item.decisions.length > 0 && (
          <Block title={t.decisions}>
            <DecisionCards decisions={item.decisions} />
          </Block>
        )}

        {item.stack.length > 0 && (
          <Block title={t.stack}>
            <RoleChips items={item.stack} />
          </Block>
        )}

        {item.deepDive && (
          <details className="group border-t border-border pt-6">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-xs uppercase tracking-widest text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
              <ChevronDown size={14} className="transition-transform group-open:rotate-180" aria-hidden="true" />
              {t.deepDive}
            </summary>
            <div className="mt-6 max-w-3xl">
              <RichText text={item.deepDive[language]} />
            </div>
          </details>
        )}

        {item.acknowledgments && (
          <Block title={t.thanks}>
            <Surface className="flex flex-col gap-6 p-6 md:flex-row md:items-center">
              <p className="flex-1 text-[0.9375rem] italic leading-relaxed text-muted-foreground">
                "{item.acknowledgments.text[language]}"
              </p>
              <a
                href={`https://github.com/${item.acknowledgments.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex shrink-0 items-center gap-3 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                <img
                  src={`https://github.com/${item.acknowledgments.github}.png`}
                  alt=""
                  loading="lazy"
                  className="h-10 w-10 rounded-full border border-border object-cover"
                />
                <span className="flex flex-col">
                  <span>{item.acknowledgments.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">@{item.acknowledgments.github}</span>
                </span>
                <Github size={16} className="ml-2 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
              </a>
            </Surface>
          </Block>
        )}
      </article>
    </main>
  )
}
