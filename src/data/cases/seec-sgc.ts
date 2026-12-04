import type { Case } from './types'

export const seecSgc: Case = {
  id: 'seec-sgc',
  group: 'seec',
  published: true,
  order: 2,
  title: { pt: 'SGC · Gerenciamento de chamados', en: 'SGC · Ticket management' },
  tagline: {
    pt: 'Fila de suporte em tempo real para a equipe técnica da secretaria.',
    en: "Real-time support queue for the secretariat's technical team.",
  },
  status: { pt: 'Uso interno · SEEC-RN', en: 'Internal use · SEEC-RN' },
  repos: ['sgc-api', 'sgc-app'],
  kpis: [
    { label: { pt: 'commits meus', en: 'my commits' }, stat: 'system.sgc.commits' },
    { label: { pt: 'models', en: 'models' }, stat: 'system.sgc.prismaModels' },
    { label: { pt: 'migrations', en: 'migrations' }, stat: 'system.sgc.migrations' },
    { label: { pt: 'meses no projeto', en: 'months on the project' }, stat: 'system.sgc.months' },
  ],
  roles: [
    { pt: 'Presença em tempo real', en: 'Real-time presence' },
    { pt: 'Login AD/LDAP', en: 'AD/LDAP login' },
    { pt: 'Nota de boas práticas', en: 'Best-practice score' },
    { pt: 'Passagem de chamado', en: 'Ticket handover' },
    { pt: 'Avisos gerais', en: 'General announcements' },
    { pt: 'Integração com Oráculo', en: 'Oráculo integration' },
  ],
  decisions: [
    {
      title: { pt: 'Presença dos técnicos no Redis', en: 'Technician presence in Redis' },
      detail: {
        pt: 'Snapshot e eventos via Socket.IO no dashboard',
        en: 'Snapshot and Socket.IO events on the dashboard',
      },
    },
    {
      title: { pt: 'Chat só do responsável', en: 'Only the assignee chats' },
      detail: {
        pt: 'Resto da equipe com leitura liberada',
        en: 'The rest of the team gets read access',
      },
    },
    {
      title: { pt: 'Nota de qualidade v1 → v3', en: 'Quality score v1 → v3' },
      detail: {
        pt: 'Critérios, primeiro contato e palavra nova',
        en: 'Criteria, first contact and new-word scoring',
      },
    },
  ],
  flow: [
    { label: { pt: 'Solicitante abre chamado', en: 'Requester opens a ticket' } },
    { label: { pt: 'Fila em tempo real', en: 'Real-time queue' } },
    { label: { pt: 'Técnico aceita ou recusa', en: 'Technician accepts or declines' } },
    { label: { pt: 'Atendimento com chat', en: 'Support with chat' } },
    { label: { pt: 'Nota de boas práticas', en: 'Best-practice score' } },
  ],
  media: [
    {
      type: 'image',
      alt: { pt: 'Fila de atendimento com dados fictícios', en: 'Support queue with mock data' },
      mock: true,
    },
  ],
  stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'Socket.IO', 'React', 'Zustand', 'Tailwind CSS'],
}
