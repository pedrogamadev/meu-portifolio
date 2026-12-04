import type { Case } from './types'

export const semaforoEnv: Case = {
  id: 'semaforo-env',
  group: 'outros',
  published: true,
  order: 1,
  title: 'Semáforo Env',
  tagline: {
    pt: 'Extensão do VS Code que troca perfis do `.env` e sobe os serviços num painel só.',
    en: 'VS Code extension that switches `.env` profiles and starts services from a single panel.',
  },
  status: { pt: 'Publicado no VS Code Marketplace', en: 'Published on the VS Code Marketplace' },
  links: {
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=arabella-dev.semaforo-env',
    github: 'https://github.com/pedrogamadev/env-profile-switcher',
  },
  repos: ['semaforo-env'],
  kpis: [{ label: { pt: 'commits', en: 'commits' }, stat: 'semaforo-env.commits' }],
  roles: [
    { pt: 'Autor único', en: 'Sole author' },
    { pt: 'Extensão VS Code', en: 'VS Code extension' },
    { pt: 'UX de ferramenta de dev', en: 'Developer tool UX' },
  ],
  decisions: [
    {
      title: { pt: 'Freio de mão', en: 'Handbrake' },
      detail: {
        pt: 'Cancela `prisma migrate dev` apontado para o banco da equipe',
        en: 'Cancels `prisma migrate dev` when it points at the team database',
      },
    },
    {
      title: { pt: 'Organização automática do `.env`', en: 'Automatic `.env` organization' },
      detail: {
        pt: 'Detecta alternativas comentadas e monta os grupos',
        en: 'Detects commented-out alternatives and builds the groups',
      },
    },
  ],
  media: [
    {
      type: 'gif',
      src: 'semaforo-env/demo.gif',
      alt: {
        pt: 'Semáforo Env no VS Code: painel de perfis trocando o banco do .env entre local, teste e homolog',
        en: 'Semáforo Env in VS Code: profiles panel switching the .env database between local, test and staging',
      },
      mock: false,
    },
  ],
  stack: ['TypeScript', 'VS Code Extension API'],
}
