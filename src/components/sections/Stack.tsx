import { useLanguage } from '../../contexts/LanguageContext'
import { Surface } from '@/components/ui/Surface'
import renderIcon from '@/assets/icons/render.svg'

type Tech = { name: string; icon?: string; fallback?: string }
type Group = { title: { pt: string; en: string }; items: Tech[] }

const skill = (id: string) => `https://skillicons.dev/icons?i=${id}`

// Só entra aqui o que aparece em package.json ou .github/workflows dos repositórios
// (exceção: Mercado Pago, integrado via HTTP sem SDK no Catálogo Fácil).
const GROUPS: Group[] = [
  {
    title: { pt: 'Front-end', en: 'Front-end' },
    items: [
      { name: 'React', icon: skill('react') },
      { name: 'TypeScript', icon: skill('ts') },
      { name: 'Vite', icon: skill('vite') },
      { name: 'Tailwind CSS', icon: skill('tailwind') },
      { name: 'Zustand', fallback: 'ZU' },
      { name: 'Socket.IO Client', fallback: 'IO' },
      { name: 'PixiJS', fallback: 'PX' },
    ],
  },
  {
    title: { pt: 'Back-end', en: 'Back-end' },
    items: [
      { name: 'Node.js', icon: skill('nodejs') },
      { name: 'Express', icon: skill('express') },
      { name: 'NestJS', icon: skill('nestjs') },
      { name: 'Prisma', icon: skill('prisma') },
      { name: 'PostgreSQL', icon: skill('postgres') },
      { name: 'Redis', icon: skill('redis') },
      { name: 'Socket.IO', fallback: 'IO' },
      { name: 'Colyseus', fallback: 'CY' },
    ],
  },
  {
    title: { pt: 'Autenticação e integrações', en: 'Authentication and integrations' },
    items: [
      { name: 'AD/LDAP', fallback: 'AD' },
      { name: 'JWT', fallback: 'JWT' },
      { name: 'Mercado Pago', fallback: 'MP' },
      { name: 'Resend', fallback: 'RS' },
      { name: 'Supabase', icon: skill('supabase') },
    ],
  },
  {
    title: { pt: 'Infra', en: 'Infra' },
    items: [
      { name: 'Docker', icon: skill('docker') },
      { name: 'GitHub Actions', icon: skill('githubactions') },
      { name: 'Vercel', icon: skill('vercel') },
      { name: 'Render', icon: renderIcon, fallback: 'RD' },
    ],
  },
]

function TechIcon({ name, icon, fallback }: Tech) {
  return (
    <>
      {icon && (
        <img
          src={icon}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          className="h-6 w-6 shrink-0 object-contain"
          onError={e => {
            e.currentTarget.style.display = 'none'
            const badge = e.currentTarget.nextElementSibling as HTMLElement | null
            if (badge) badge.style.display = 'flex'
          }}
        />
      )}
      <span
        aria-hidden="true"
        className="h-6 w-6 shrink-0 items-center justify-center border border-border bg-muted font-mono text-[8px] font-bold leading-none text-foreground"
        style={{ display: icon ? 'none' : 'flex' }}
      >
        {fallback ?? name.slice(0, 2).toUpperCase()}
      </span>
    </>
  )
}

export function Stack() {
  const { language } = useLanguage()

  return (
    <section id="stack" className="border-t border-border/30 bg-background py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Stack</h2>
          <p className="mb-4 font-serif text-3xl tracking-tight md:text-4xl">
            {language === 'pt' ? 'Tecnologias que uso no dia a dia' : 'Technologies I use daily'}
          </p>
          <p className="mx-auto max-w-xl text-muted-foreground">
            {language === 'pt'
              ? 'Agrupadas por área, só com o que aparece nos meus repositórios.'
              : 'Grouped by area, only what shows up in my repositories.'}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map(group => (
            <Surface as="section" key={group.title.pt} className="p-5">
              <h3 className="mb-4 font-mono text-[11px] uppercase tracking-widest text-foreground">
                {group.title[language]}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map(tech => (
                  <li key={tech.name} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <TechIcon {...tech} />
                    <span>{tech.name}</span>
                  </li>
                ))}
              </ul>
            </Surface>
          ))}
        </div>
      </div>
    </section>
  )
}
