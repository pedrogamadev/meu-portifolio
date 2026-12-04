import type { Case } from './types'

// Sem mídia: não usar captura de tela deste sistema.
export const seecFee: Case = {
  id: 'seec-fee',
  group: 'seec',
  published: true,
  order: 5,
  title: { pt: 'FEE · Movimentação financeira das escolas', en: 'FEE · School financial transactions' },
  tagline: {
    pt: 'Extratos, saldos e relatórios financeiros das escolas estaduais.',
    en: 'Bank statements, balances and financial reports for state schools.',
  },
  status: { pt: 'Uso interno · SEEC-RN', en: 'Internal use · SEEC-RN' },
  repos: ['back-fee', 'front-fee'],
  kpis: [
    { label: { pt: 'commits meus', en: 'my commits' }, stat: 'system.fee.commits' },
    { label: { pt: 'meses no projeto', en: 'months on the project' }, stat: 'system.fee.months' },
  ],
  roles: [
    { pt: 'Integração com Banco do Brasil', en: 'Banco do Brasil integration' },
    { pt: 'Relatórios com filtros e CSV', en: 'Reports with filters and CSV' },
    { pt: 'QR Code da nota fiscal', en: 'Invoice QR Code' },
    { pt: 'Renovação de sessão', en: 'Session renewal' },
  ],
  decisions: [
    {
      title: { pt: 'Uma tabela para cinco telas', en: 'One table for five screens' },
      detail: {
        pt: '`TabelaGenerica` eliminou a duplicação do painel admin',
        en: '`TabelaGenerica` removed duplication in the admin panel',
      },
    },
    {
      title: { pt: 'Sessão renovada sem relogin', en: 'Session renewed without logging in again' },
      detail: {
        pt: 'Refresh token no front e no back',
        en: 'Refresh token on the front end and the back end',
      },
    },
    {
      title: { pt: 'CPF e CNPJ intactos', en: 'CPF and CNPJ kept intact' },
      detail: {
        pt: 'Zeros à esquerda preservados nos relatórios',
        en: 'Leading zeros preserved in reports',
      },
    },
  ],
  flow: [
    { label: 'Banco do Brasil' },
    { label: { pt: 'Extrato e saldo', en: 'Statement and balance' } },
    { label: { pt: 'Filtros por histórico', en: 'Filters by transaction history' } },
    { label: { pt: 'Relatório', en: 'Report' } },
    { label: { pt: 'Exportação CSV', en: 'CSV export' } },
  ],
  media: [],
  stack: ['Express', 'Prisma', 'PostgreSQL', 'React', 'Vite'],
}
