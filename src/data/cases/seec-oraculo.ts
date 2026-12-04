import type { Case } from './types'

export const seecOraculo: Case = {
  id: 'seec-oraculo',
  group: 'seec',
  published: true,
  order: 3,
  title: { pt: 'Oráculo · Base de soluções', en: 'Oráculo · Solutions knowledge base' },
  tagline: {
    pt: 'Tutoriais e resoluções do suporte, consultados direto pelo SGC.',
    en: 'Support tutorials and resolutions, queried straight from SGC.',
  },
  status: { pt: 'Uso interno · SEEC-RN', en: 'Internal use · SEEC-RN' },
  repos: ['oraculo'],
  kpis: [
    { label: { pt: 'commits meus', en: 'my commits' }, stat: 'system.oraculo.commits' },
    { label: { pt: 'pipelines de CI/CD', en: 'CI/CD pipelines' }, stat: 'oraculo.workflows' },
  ],
  roles: [
    { pt: 'Tutoriais em Markdown', en: 'Markdown tutorials' },
    { pt: 'Diagramas e imagens', en: 'Diagrams and images' },
    { pt: 'Rotas de integração com o SGC', en: 'Integration routes for SGC' },
    { pt: 'CI/CD no padrão do SGC', en: 'CI/CD following the SGC pattern' },
  ],
  decisions: [
    {
      title: { pt: 'Conteúdo em Markdown', en: 'Content in Markdown' },
      detail: {
        pt: 'Tutoriais com imagens, diagramas e guia de IA',
        en: 'Tutorials with images, diagrams and an AI guide',
      },
    },
    {
      title: { pt: 'Imagens com origem validada', en: 'Images with a validated origin' },
      detail: {
        pt: 'A URL da imagem é conferida antes de exibir',
        en: 'The image URL is checked before it is displayed',
      },
    },
  ],
  flow: [
    { label: { pt: 'Técnico no SGC', en: 'Technician in SGC' } },
    { label: { pt: 'Consulta ao Oráculo', en: 'Oráculo lookup' } },
    { label: { pt: 'Resolução exibida no chamado', en: 'Resolution shown on the ticket' } },
  ],
  media: [
    {
      type: 'image',
      alt: { pt: 'Tutorial do Oráculo com dados fictícios', en: 'Oráculo tutorial with mock data' },
      mock: true,
    },
  ],
  stack: ['Express', 'Prisma', 'PostgreSQL', 'React', 'Tailwind CSS'],
}
