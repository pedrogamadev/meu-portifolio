import type { Case } from './types'

export const rainbowPixel: Case = {
  id: 'rainbow-pixel',
  group: 'outros',
  published: true,
  order: 2,
  title: 'Rainbow Pixel',
  tagline: {
    pt: 'Tiro tático 2D multiplayer no navegador, 2v2, com paredes destrutíveis.',
    en: '2D multiplayer tactical shooter in the browser, 2v2, with destructible walls.',
  },
  status: { pt: 'Em desenvolvimento · marco 0.3', en: 'In development · milestone 0.3' },
  repos: ['rainbow-pixel'],
  kpis: [
    { label: { pt: 'commits', en: 'commits' }, stat: 'rainbow-pixel.commits' },
    { label: { pt: 'marcos entregues', en: 'milestones delivered' }, value: '3' },
  ],
  roles: [
    { pt: 'Servidor autoritativo', en: 'Authoritative server' },
    { pt: 'Rede em tempo real', en: 'Real-time networking' },
    { pt: 'Bots', en: 'Bots' },
    { pt: 'Monorepo', en: 'Monorepo' },
  ],
  decisions: [
    {
      title: { pt: 'Servidor autoritativo', en: 'Authoritative server' },
      detail: {
        pt: 'Colyseus valida movimento e tiro',
        en: 'Colyseus validates movement and shooting',
      },
    },
    {
      title: { pt: 'Bots completam a sala', en: 'Bots fill the room' },
      detail: {
        pt: 'Partida começa mesmo sem 4 jogadores',
        en: 'A match starts even without 4 players',
      },
    },
  ],
  flow: [
    { label: { pt: '0.1 Fundação', en: '0.1 Foundation' } },
    { label: { pt: '0.2 Movimento em rede', en: '0.2 Networked movement' } },
    { label: { pt: '0.3 Tiro', en: '0.3 Shooting' } },
  ],
  media: [
    {
      type: 'gif',
      alt: { pt: 'Partida 2v2 do Rainbow Pixel no navegador', en: 'Rainbow Pixel 2v2 match in the browser' },
      mock: false,
    },
  ],
  stack: ['TypeScript', 'PixiJS', 'React', 'Colyseus', 'Express', 'Prisma', 'Supabase'],
}
