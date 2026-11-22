import type { Case } from './types'

export const catalogofacil: Case = {
  id: 'catalogofacil',
  group: 'destaque',
  published: true,
  order: 1,
  title: 'Catálogo Fácil',
  tagline: {
    pt: 'Catálogos digitais multiempresa por link e QR Code, com pedido pelo WhatsApp.',
    en: 'Multi-tenant digital catalogs shared by link and QR Code, with orders sent via WhatsApp.',
  },
  status: { pt: 'Em produção', en: 'Live' },
  links: { url: 'https://www.catalogofacil.shop/' },
  repos: ['cardapio-app', 'cardapio-service-ops'],
  kpis: [
    { label: { pt: 'models no banco', en: 'database models' }, stat: 'cardapio-app.prismaModels' },
    { label: { pt: 'migrations', en: 'migrations' }, stat: 'cardapio-app.migrations' },
    { label: { pt: 'arquivos de teste', en: 'test files' }, stat: 'cardapio-app.testFiles' },
    { label: { pt: 'decisões registradas', en: 'recorded decisions' }, stat: 'cardapio-app.adrs' },
  ],
  roles: [
    { pt: 'Produto e arquitetura', en: 'Product and architecture' },
    { pt: 'Multi-tenant com papéis', en: 'Multi-tenant with roles' },
    { pt: 'Assinaturas com Mercado Pago', en: 'Subscriptions with Mercado Pago' },
    { pt: 'Desenvolvimento com agentes de IA', en: 'Development with AI agents' },
    { pt: 'Testes com Vitest', en: 'Testing with Vitest' },
  ],
  decisions: [
    {
      title: { pt: 'Carrinho termina no WhatsApp', en: 'The cart ends on WhatsApp' },
      detail: {
        pt: 'A loja confirma valor, prazo e pagamento no próprio canal',
        en: 'The store confirms price, timing and payment in its own channel',
      },
    },
    {
      title: { pt: 'Operação do plano MAX em serviço separado', en: 'MAX plan operations in a separate service' },
      detail: {
        pt: 'Pedido, kanban, estoque e KDS no schema `ops`',
        en: 'Orders, kanban, stock and KDS in the `ops` schema',
      },
    },
    {
      title: { pt: 'Estoque reserva na entrada, baixa no aceite', en: 'Stock reserved on entry, deducted on acceptance' },
      detail: {
        pt: 'Evita vender o que já está prometido',
        en: 'Avoids selling what is already promised',
      },
    },
  ],
  flow: [
    { label: { pt: 'Vitrine', en: 'Storefront' } },
    { label: { pt: 'Sacola', en: 'Bag' } },
    { label: { pt: 'WhatsApp da loja', en: "Store's WhatsApp" } },
    { label: { pt: 'Pedido', en: 'Order' }, note: { pt: 'Plano MAX', en: 'MAX plan' } },
    { label: 'Kanban', note: { pt: 'Plano MAX', en: 'MAX plan' } },
    { label: { pt: 'Cozinha (KDS)', en: 'Kitchen (KDS)' }, note: { pt: 'Plano MAX', en: 'MAX plan' } },
  ],
  media: [
    {
      type: 'image',
      src: 'catalogofacil/1.png',
      alt: {
        pt: 'Painel do lojista no Catálogo Fácil com atalhos, categorias, itens e visitas',
        en: 'Catálogo Fácil merchant dashboard with shortcuts, categories, items and visits',
      },
      mock: false,
    },
  ],
  stack: [
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'Prisma',
    'PostgreSQL',
    'Supabase Storage',
    'Mercado Pago',
    'Resend',
  ],
  deepDive: {
    pt: `Catálogo Fácil é uma plataforma para comércios criarem vitrines digitais próprias, divulgadas por link e QR Code, sem depender de marketplace para apresentar produtos, preços e identidade visual.

## Como funciona

Cada loja publica um catálogo organizado por categorias, itens, fotos, preços, variações, disponibilidade e busca. Quando o delivery está habilitado, o cliente monta a sacola, informa os dados necessários e escolhe entrega ou retirada. A finalização gera uma mensagem estruturada e abre o WhatsApp da loja.

## Operação do lojista

O painel permite administrar catálogo, categorias, itens, variações, disponibilidade, visibilidade por vitrine, sugestões, lixeira, identidade visual, links, QR Code, formas de pagamento informativas, equipe, convites, métricas de vitrine, assinatura e histórico de alterações.

## Arquitetura e engenharia

O projeto usa React, TypeScript e Vite no frontend; Node.js, Express, Prisma e PostgreSQL no backend. A modelagem isola cada loja por relações e autorização contextual, com papéis de proprietário, gerente e administração global. Há integrações para armazenamento de imagens, cobrança de assinatura e e-mails transacionais.

## Limites e semântica importante

O carrinho não vira um pedido salvo no Catálogo Fácil. Ele permanece no navegador e, ao finalizar, abre uma conversa no WhatsApp com a mensagem pronta. A loja confirma disponibilidade, valor final, prazo, entrega e pagamento diretamente com o cliente; as métricas representam navegação e intenção, não vendas confirmadas.

## Como trabalho com IA

O desenvolvimento usa agentes de IA (Claude Code) guiados por um \`CLAUDE.md\`, regras por pasta, skills de fluxo, ADRs em \`docs/decisoes\` e testes como trava. Por isso o agente aparece como autor de parte dos commits.

## Para quem foi pensado

Voltado a pequenos e médios comércios que precisam organizar uma vitrine digital própria, especialmente alimentação, moda, beleza, saúde, casa, automotivo, pet e serviços.

## Para quem é viável

Viável para negócios que usam WhatsApp no atendimento e querem reduzir perguntas repetidas, concentrar catálogo e facilitar a descoberta por link ou QR Code, sem substituir sua confirmação comercial no canal de atendimento.`,
    en: `Catálogo Fácil is a platform for businesses to create their own digital storefronts, shared through a link and QR Code, without relying on a marketplace to present products, prices, and visual identity.

## How it works

Each store publishes a catalog organized by categories, items, photos, prices, variations, availability, and search. When delivery is enabled, customers build a cart, provide the needed details, and choose delivery or pickup. Finishing the flow creates a structured message and opens the store's WhatsApp.

## Store operations

The dashboard lets merchants manage catalogs, categories, items, variations, availability, storefront visibility, suggestions, trash, visual identity, links, QR Codes, informational payment options, team members, invitations, storefront metrics, subscriptions, and change history.

## Architecture and engineering

The project uses React, TypeScript, and Vite on the frontend; Node.js, Express, Prisma, and PostgreSQL on the backend. Its data model isolates each store through contextual relations and authorization, with owner, manager, and global administration roles. It integrates image storage, subscription billing, and transactional emails.

## Important limits and semantics

The cart does not become an order stored in Catálogo Fácil. It stays in the browser and, when finished, opens WhatsApp with a prepared message. The store confirms availability, final amount, timing, delivery, and payment directly with the customer; metrics represent navigation and intent, not confirmed sales.

## How I work with AI

Development uses AI agents (Claude Code) guided by a \`CLAUDE.md\`, per-folder rules, workflow skills, ADRs in \`docs/decisoes\` and tests as a safety net. That is why the agent appears as the author of part of the commits.

## Who it was designed for

Built for small and medium local businesses that need to organize their own digital storefront, especially food, fashion, beauty, health, home, automotive, pet, and service businesses.

## Who it works for

A fit for businesses that use WhatsApp for customer service and want to reduce repeated questions, centralize their catalog, and make it easier to find through a link or QR Code, without replacing commercial confirmation in the service channel.`,
  },
  acknowledgments: {
    name: 'Flávia Regina',
    github: 'flaviamarinho10',
    text: {
      pt: 'Preciso agradecer a @flaviamarinho10 pela contribuição nesse projeto, ela é minha namorada e me ajudou no desenvolvimento visual, ideias e códigos.',
      en: 'I want to thank @flaviamarinho10 for her contribution to this project; she is my girlfriend and helped me with the visual development, ideas, and code.',
    },
  },
}
