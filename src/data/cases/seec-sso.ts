import type { Case } from './types'

export const seecSso: Case = {
  id: 'seec-sso',
  group: 'seec',
  published: true,
  order: 1,
  title: { pt: 'SSO · Login central', en: 'SSO · Central login' },
  tagline: {
    pt: 'Login único dos sistemas da SEEC/GPD, autenticado no Active Directory.',
    en: 'Single sign-on for SEEC/GPD systems, authenticated against Active Directory.',
  },
  status: { pt: 'Uso interno · SEEC-RN', en: 'Internal use · SEEC-RN' },
  repos: ['sso-api', 'sso-app'],
  kpis: [
    { label: { pt: 'commits meus', en: 'my commits' }, stat: 'system.sso.commits' },
    { label: { pt: 'models', en: 'models' }, stat: 'system.sso.prismaModels' },
    { label: { pt: 'pipelines de CI/CD', en: 'CI/CD pipelines' }, stat: 'sso-api.workflows' },
    { label: { pt: 'sistemas integrados', en: 'integrated systems' }, value: '2' },
  ],
  roles: [
    { pt: 'Autor principal', en: 'Lead author' },
    { pt: 'NestJS 11 e Prisma 7', en: 'NestJS 11 and Prisma 7' },
    { pt: 'AD/LDAP', en: 'AD/LDAP' },
    { pt: 'CI/CD homologação e produção', en: 'CI/CD for staging and production' },
    { pt: 'Backup e restore do banco', en: 'Database backup and restore' },
    { pt: 'Testes e2e', en: 'E2E tests' },
  ],
  decisions: [
    {
      title: { pt: 'Um login para todos os sistemas', en: 'One login for every system' },
      detail: {
        pt: 'Authorize, token e sessão no lugar de login por sistema',
        en: 'Authorize, token and session instead of a login per system',
      },
    },
    {
      title: { pt: 'Branch define o ambiente', en: 'The branch defines the environment' },
      detail: {
        pt: '`development` publica em homologação, `main` em produção',
        en: '`development` deploys to staging, `main` to production',
      },
    },
    {
      title: { pt: 'Restauração testada', en: 'Tested restore' },
      detail: {
        pt: 'Backup do banco com script de teste de restore',
        en: 'Database backup with a restore test script',
      },
    },
  ],
  flow: [
    { label: { pt: 'Sistema (SGC ou Oráculo)', en: 'System (SGC or Oráculo)' } },
    { label: 'SSO authorize' },
    { label: 'Active Directory' },
    { label: 'Token' },
    { label: { pt: 'Sessão', en: 'Session' } },
  ],
  media: [],
  stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Passport LDAP', 'React', 'Vite', 'Docker'],
}
