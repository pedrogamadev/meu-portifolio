import type { Case } from './types'

export const seecControle: Case = {
  id: 'seec-controle',
  group: 'seec',
  published: true,
  order: 4,
  title: { pt: 'Controle · Estações de trabalho', en: 'Controle · Workstations' },
  tagline: {
    pt: 'Mapa de setores, ilhas e equipamentos, com etiquetas QR impressas pelo navegador.',
    en: 'Map of sectors, desk clusters and equipment, with QR labels printed from the browser.',
  },
  status: { pt: 'Uso interno · SEEC-RN', en: 'Internal use · SEEC-RN' },
  repos: ['back-controle', 'front-controle'],
  kpis: [
    { label: { pt: 'commits meus', en: 'my commits' }, stat: 'system.controle.commits' },
    { label: { pt: 'models', en: 'models' }, stat: 'system.controle.prismaModels' },
    { label: { pt: 'migrations', en: 'migrations' }, stat: 'system.controle.migrations' },
  ],
  roles: [
    { pt: 'CRUD de setores, ilhas e equipamentos', en: 'CRUD for sectors, clusters and equipment' },
    { pt: 'Importação do OCS', en: 'OCS inventory import' },
    { pt: 'Impressão Niimbot via Web Bluetooth', en: 'Niimbot printing via Web Bluetooth' },
    { pt: 'Permissões por perfil', en: 'Role-based permissions' },
    { pt: 'Auditoria de ações', en: 'Action audit log' },
    { pt: 'API consultada pelo SGC', en: 'API queried by SGC' },
  ],
  decisions: [
    {
      title: { pt: 'Etiqueta impressa do navegador', en: 'Labels printed from the browser' },
      detail: {
        pt: 'Web Bluetooth com impressão em massa e prévia em grade',
        en: 'Web Bluetooth with bulk printing and a grid preview',
      },
    },
    {
      title: { pt: 'Toda ação auditada', en: 'Every action audited' },
      detail: {
        pt: 'Permissões por perfil e página de auditoria',
        en: 'Role-based permissions and an audit page',
      },
    },
    {
      title: { pt: 'Inativação em cascata', en: 'Cascading deactivation' },
      detail: {
        pt: 'Desativar setor ou ilha desvincula os equipamentos',
        en: 'Disabling a sector or cluster unlinks its equipment',
      },
    },
  ],
  flow: [
    { label: { pt: 'Importar inventário', en: 'Import inventory' } },
    { label: { pt: 'Vincular a setor e ilha', en: 'Link to sector and cluster' } },
    { label: { pt: 'Gerar QR', en: 'Generate QR' } },
    { label: { pt: 'Imprimir etiqueta', en: 'Print label' } },
    { label: { pt: 'SGC consulta o equipamento', en: 'SGC looks up the equipment' } },
  ],
  media: [
    {
      type: 'image',
      alt: { pt: 'Impressão de etiqueta QR com dados fictícios', en: 'QR label printing with mock data' },
      mock: true,
    },
  ],
  stack: ['Express', 'Prisma', 'PostgreSQL', 'React', 'shadcn/ui', 'TanStack Query', 'Web Bluetooth'],
}
