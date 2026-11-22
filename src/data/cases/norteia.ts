import type { Case } from './types'

export const norteia: Case = {
  id: 'norteia',
  group: 'outros',
  published: true,
  order: 4,
  title: 'NorteIa',
  tagline: {
    pt: 'SaaS de gestão comercial multi-tenant no ciclo Lead → Proposta → Cliente → Projeto, com propostas por IA.',
    en: 'Multi-tenant sales management SaaS for the Lead → Proposal → Client → Project cycle, with AI proposals.',
  },
  status: { pt: 'Em desenvolvimento · MVP em construção', en: 'In development · MVP under construction' },
  repos: [],
  kpis: [],
  roles: [
    { pt: 'Multi-tenant por workspace', en: 'Workspace-based multi-tenancy' },
    { pt: 'Propostas com IA (Gemini)', en: 'AI proposals (Gemini)' },
    { pt: 'LGPD no modelo de dados', en: 'LGPD in the data model' },
  ],
  decisions: [],
  media: [
    {
      type: 'image',
      src: 'norteia/1.png',
      alt: {
        pt: 'Dashboard do NorteIa com pipeline, receita do mês e Inbox de Ações',
        en: 'NorteIa dashboard with pipeline, monthly revenue and Action Inbox',
      },
      mock: false,
    },
  ],
  stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Gemini 2.0', 'LGPD'],
  deepDive: {
    pt: `NorteIa é um SaaS de gestão comercial multi-tenant para freelancers e microagências, em desenvolvimento ativo. O nome vem do verbo nortear: a proposta não é guardar dados — é orientar o profissional sobre o que precisa ser feito agora.

O ciclo previsto vai do primeiro lead ao recibo final: captura de leads, geração de proposta com apoio de IA a partir do briefing bruto, aceite digital pelo cliente, kanban do projeto e dashboard financeiro com emissão de Recibo de Pagamento em PDF (sem NF-e e sem gateway no MVP — decisão consciente, registrada no escopo).

O diferencial que está sendo construído em torno disso é a **Inbox de Ações**: uma fila priorizada que diz "cobre essa parcela atrasada", "responde essa proposta visualizada", "libera esse projeto travado por sinal" — com mensagem pronta para disparar no WhatsApp do cliente em um clique.

A arquitetura é multi-tenant com isolamento por workspace (Personal e Studio), e o modelo de dados foi desenhado com LGPD desde o início — consentimento versionado, direito de exportação e anonimização do titular.

## Para quem foi pensado

Freelancers, designers, devs e microagências que hoje gerenciam o comercial em planilha, WhatsApp e cabeça — e que por isso perdem proposta no meio do caminho, esquecem follow-up e refazem orçamento do zero a cada lead.

## Para quem é viável

Profissionais autônomos e times de 1 a 10 pessoas que precisam de uma ferramenta enxuta para conduzir o ciclo comercial — sem pagar pelo excesso de HubSpot ou Pipedrive, e sem a fricção de costurar Notion + Bonsai + Trello + planilha na mão.`,
    en: `NorteIa is a multi-tenant commercial management SaaS for freelancers and micro-agencies, in active development. The name comes from the verb "nortear" (to guide): the goal is not to store data — it's to guide the professional on what needs to be done right now.

The planned cycle goes from the first lead to the final receipt: lead capture, AI-assisted proposal generation from raw briefings, digital acceptance by the client, project kanban, and financial dashboard with PDF Receipt issuance (no invoice and no gateway in the MVP — a conscious decision recorded in the scope).

The differentiator being built around this is the **Action Inbox**: a prioritized queue that says "collect this overdue installment", "reply to this viewed proposal", "release this project blocked by down payment" — with a ready-to-send message to shoot to the client's WhatsApp in one click.

The architecture is multi-tenant with workspace isolation (Personal and Studio), and the data model was designed with GDPR (LGPD) in mind from the start — versioned consent, right to export, and data subject anonymization.

## Who it was designed for

Freelancers, designers, devs, and micro-agencies who currently manage sales via spreadsheets, WhatsApp, and memory — and therefore lose track of proposals, forget follow-ups, and redo budgets from scratch for each lead.

## Who it works for

Solo professionals and teams of 1 to 10 people who need a lean tool to run the commercial cycle — without paying for the excess of HubSpot or Pipedrive, and without the friction of stitching Notion + Bonsai + Trello + spreadsheets by hand.`,
  },
  acknowledgments: {
    name: 'Freitas',
    github: 'Freitas024',
    text: {
      pt: 'Um agradecimento especial ao meu amigo @Freitas024, que está desenvolvendo esse sistema junto comigo. Tem sido uma parceria muito boa para dividir códigos e ideias na construção desse produto!',
      en: "A special thanks to my friend @Freitas024, who is developing this system alongside me. It's been a great partnership sharing code and ideas in building this product!",
    },
  },
}
