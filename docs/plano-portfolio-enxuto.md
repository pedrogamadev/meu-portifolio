# Plano: portfólio enxuto e orientado a cases

Especificação para execução pelo Claude Code no repositório `meu-portifolio`.
Escopo desta etapa: estrutura, conteúdo e correções. O redesign liquid glass é uma etapa posterior e NÃO faz parte deste plano.

## 1. Contexto

- Repositório: `meu-portifolio` (React 19 + Vite + TypeScript + Tailwind 4 + framer-motion + react-router-dom). Deploy na Vercel.
- Os repositórios irmãos ficam na mesma pasta pai (`../`): `catalogo-facil/`, `SEEC/`, `env-profile-switcher/`, `rainbow-pixel/`.
- Dados de conteúdo hoje: `src/data/pt.ts` e `src/data/en.ts` (bilíngue via `LanguageContext`). Imagens de projeto: `src/assets/projetos/<id>/<n>.png` lidas por `src/data/projectImages.ts`.
- Problemas atuais:
  - Sem `vercel.json`: a URL direta `/projeto/<id>` retorna 404 na Vercel.
  - `index.html` com `lang="en"`, título "Pedro Gama - Portifolio", sem meta description, sem Open Graph.
  - `src/components/sections/ProductMindset.tsx` e `productMindset` (pt/en) não são renderizados em lugar nenhum.
  - Projeto `smp` sem produto visível ocupa espaço de destaque.
  - Nenhum sistema da SEEC-RN aparece, apesar de 163 commits do autor em 9 repositórios.
  - `longDescription` dos projetos é texto longo em markdown.
  - Seção de stack omite tecnologias usadas de fato (NestJS, Socket.IO, Redis, AD/LDAP, Docker, CI/CD, Mercado Pago, Colyseus, PixiJS).

## 2. Objetivo

Transformar a seção de projetos em cases visuais com pouco texto, alimentados por números extraídos dos repositórios, e preparar a estrutura para receber os cases da CMV depois, sem publicá-los agora.

## 3. Restrições

1. Trabalhar na branch `refactor/portfolio-enxuto` criada a partir de `main`. Não fazer push. Não reescrever histórico.
2. Commits pequenos, um por fase, em Conventional Commits em PT-BR (ex.: `feat(cases): ...`, `fix(deploy): ...`, `chore(conteudo): ...`).
3. Antes de alterar arquivos, apresentar o plano de execução por fase e aguardar aprovação.
4. Não adicionar dependências de runtime. Dependência de desenvolvimento permitida: `tsx` (para scripts). Não adicionar mermaid nem bibliotecas de diagrama.
5. Manter a identidade visual atual (tokens de `src/index.css`). Toda superfície de card deve usar um único componente `Surface` com prop `variant`, para que o glass possa ser aplicado depois trocando só esse componente.
6. Todo texto novo existe em PT-BR e EN. PT-BR é a fonte; EN é tradução fiel.
7. Nenhuma mídia com dado real de sistema interno (SEEC ou CMV). Mídia desses sistemas só com dados fictícios e marcada `mock: true`.
8. Não incluir link de GitHub de repositório privado. Verificar visibilidade com `gh repo view <owner>/<repo> --json visibility` quando `gh` estiver disponível; se não for possível verificar, omitir o link.
9. Não incluir e-mails de terceiros, nomes de colegas (exceto agradecimentos já existentes) ou números de commits de outras pessoas.
10. Limites de conteúdo por case (validados por script, ver Fase 3): `tagline` até 120 caracteres; até 4 KPIs; até 6 chips de papel; até 3 decisões, título da decisão até 60 caracteres e detalhe até 90 caracteres; `deepDive` opcional e sempre recolhido.

## 4. Fases

### Fase 1: correções de deploy e SEO

1. Criar `vercel.json` com rewrite de SPA: todas as rotas para `/index.html`.
2. `index.html`: `lang="pt-BR"`; título `Pedro Gama · Desenvolvedor Full Stack`; meta description em PT-BR (até 155 caracteres); tags Open Graph (`og:title`, `og:description`, `og:type=website`, `og:url=https://meu-portifolio-lac-theta.vercel.app/`, `og:image`) e `twitter:card=summary_large_image`. Para `og:image`, copiar `src/assets/perfil.png` para `public/og.png` e referenciar `/og.png`.
3. Em `ProjectDetail`, atualizar `document.title` e a meta description conforme o case aberto e restaurar ao sair.
4. Adicionar rota `*` com página `NotFound` simples (link para a home), bilíngue.

Critério de aceite: build passa; `vercel.json` presente; `index.html` com as tags; rota inexistente mostra `NotFound`.

### Fase 2: limpeza

1. Remover `ProductMindset.tsx` e as exportações `productMindset` de `pt.ts` e `en.ts`.
2. Remover o projeto `smp` dos dados e a pasta `src/assets/projetos/smp/`.
3. Remover `CustomCursor` (componente e uso em `App.tsx`).
4. Experiência: alterar o período da loja de suplementos para `2023 — 2025` (pt) e `2023 — 2025` (en). Não alterar o período da SEEC.

Critério de aceite: nenhum import quebrado; `npm run lint` e `npm run build` passam.

### Fase 3: modelo de dados de cases e validação

1. Criar `src/data/cases/types.ts`:

```ts
export type Localized = { pt: string; en: string }
export type CaseGroup = 'destaque' | 'seec' | 'cmv' | 'outros'
export type Kpi = { label: Localized; stat?: string; value?: string }
export type Decision = { title: Localized; detail: Localized }
export type Media = { type: 'gif' | 'image' | 'video'; src?: string; alt: Localized; mock: boolean }
export type FlowStep = { label: string; note?: Localized }
export type Case = {
  id: string
  group: CaseGroup
  published: boolean
  order: number
  title: string
  tagline: Localized
  status: Localized
  links?: { url?: string; github?: string; marketplace?: string }
  repos: string[]
  kpis: Kpi[]
  roles: Localized[]
  decisions: Decision[]
  flow?: FlowStep[]
  media: Media[]
  stack: string[]
  deepDive?: Localized
  acknowledgments?: { name: string; github: string; text: Localized }
}
```

   - `stat` referencia uma chave de `src/data/stats.json` no formato `<repoKey>.<campo>` ou `group.<grupo>.<campo>` (ver Fase 4). `value` é usado quando o KPI é manual.
   - `published: false` nunca renderiza, nem em listagem, nem em rota (rota de case não publicado cai em `NotFound`).
2. Um arquivo por case em `src/data/cases/<id>.ts` e um índice `src/data/cases/index.ts` que exporta a lista ordenada e helpers `getPublishedCases(group?)` e `getCase(id)`.
3. Criar `scripts/validate-content.ts` (executado com `tsx`) que falha com mensagem clara quando:
   - um case `published: true` contém a string `PREENCHER` em qualquer campo;
   - algum limite da Restrição 10 é violado;
   - um `stat` não existe em `stats.json`;
   - um case `published: true` do grupo `seec` ou `cmv` tem mídia com `mock: false`;
   - `id` duplicado.
4. Scripts em `package.json`: `"validate": "tsx scripts/validate-content.ts"` e `"build": "npm run validate && <build atual>"`.
5. Migrar os projetos existentes `catalogofacil`, `norteia` e `curriculoclaro` para o novo modelo, mantendo os mesmos `id` (não quebrar URLs). O texto longo atual vira `deepDive`.

Critério de aceite: `npm run validate` passa; tipos compilam; dados antigos de projetos removidos de `pt.ts`/`en.ts`.

### Fase 4: script de estatísticas

1. Criar `scripts/collect-stats.mjs` (Node puro, sem dependências; usar `child_process.execFileSync('git', ...)` com `cwd`, compatível com Windows).
2. Configuração no topo do script:

```js
const ROOT = path.resolve(import.meta.dirname, '..', '..')
const AUTHOR = 'pedrogamadev|pedrohumbertody|contatoarabelladev|01741824@sempre|PEDRO HUMBERTO|Pedro Gama'
const AGENT = 'noreply@anthropic.com'
const REPOS = {
  'cardapio-app': { path: 'catalogo-facil/cardapio-app', group: 'catalogo' },
  'cardapio-service-ops': { path: 'catalogo-facil/cardapio-service-ops', group: 'catalogo' },
  'sso-api': { path: 'SEEC/SSO/sso-api', group: 'seec', system: 'sso' },
  'sso-app': { path: 'SEEC/SSO/sso-app', group: 'seec', system: 'sso' },
  'sgc-api': { path: 'SEEC/SGC/sgc-api', group: 'seec', system: 'sgc' },
  'sgc-app': { path: 'SEEC/SGC/sgc-app', group: 'seec', system: 'sgc' },
  'oraculo': { path: 'SEEC/faq-suporte-gpd', group: 'seec', system: 'oraculo' },
  'back-controle': { path: 'SEEC/controle/back-controle', group: 'seec', system: 'controle' },
  'front-controle': { path: 'SEEC/controle/novo-front-controle', group: 'seec', system: 'controle' },
  'back-fee': { path: 'SEEC/FEE/back-fee', group: 'seec', system: 'fee' },
  'front-fee': { path: 'SEEC/FEE/front-Fee', group: 'seec', system: 'fee' },
  'rainbow-pixel': { path: 'rainbow-pixel', group: 'outros' },
  'semaforo-env': { path: 'env-profile-switcher', group: 'outros' },
}
```

3. Para cada repo, calcular:
   - `commits`: `git log --all --no-merges -E --author=<AUTHOR> --format=%h | contagem`
   - `agentCommits`: mesmo comando com `--author=<AGENT>`
   - `firstCommit` e `lastCommit` do autor (formato `YYYY-MM`)
   - `months`: meses entre `firstCommit` e `lastCommit`, inclusive
   - `prismaModels`: linhas que começam com `model ` nos arquivos de `git ls-files '*.prisma'`
   - `migrations`: quantidade de arquivos de `git ls-files` que terminam em `/migration.sql`
   - `testFiles`: quantidade de arquivos de `git ls-files` que casam `\.(test|spec)\.(ts|tsx|js)$`
   - `adrs`: quantidade de `git ls-files 'docs/decisoes/*.md'`, excluindo `README.md`
   - `workflows`: quantidade de `git ls-files '.github/workflows/*'`
4. Agregados:
   - `system.<sistema>.<campo>`: soma de `commits`, `agentCommits`, `prismaModels`, `migrations`, `testFiles`; `months` pelo intervalo combinado.
   - `group.<grupo>.<campo>`: soma de `commits`, `agentCommits` e `repos` (quantidade).
   - `total.commits`, `total.repos`, `total.seecSystems` (quantidade de sistemas distintos no grupo `seec`).
   - `generatedAt` (ISO).
5. Repo ausente no disco: registrar aviso no console e manter o valor anterior do JSON, se existir. Não falhar.
6. Saída em `src/data/stats.json` com formatação estável (2 espaços, chaves ordenadas). O arquivo é versionado. Sem e-mails nem nomes na saída.
7. Script em `package.json`: `"stats": "node scripts/collect-stats.mjs"`. NÃO rodar no build (a Vercel não acessa os repos irmãos).
8. Rodar o script uma vez e commitar o JSON gerado.

Valores de referência medidos em 22/11/2026 (usar para conferir o script, não para hardcode):

| Chave | commits | agentCommits | prismaModels | migrations |
|---|---|---|---|---|
| cardapio-app | 380 | 358 | 56 | 104 |
| cardapio-service-ops | 23 | 47 | 23 | 19 |
| system.sgc | 90 | 0 | 16 | 32 |
| system.sso | 13 | 0 | 5 | 4 |
| system.controle | 27 | 0 | 9 | 21 |
| system.fee | 25 | 0 | 6 | 2 |
| system.oraculo | 8 | 0 | 6 | 2 |
| group.seec | 163 | 0 | - | - |

Pequenas diferenças são aceitáveis se o histórico tiver mudado; diferenças grandes indicam erro no filtro de autor.

### Fase 5: componentes

1. `src/components/ui/Surface.tsx`: `variant: 'solid' | 'raised'`, usa os tokens atuais. Único ponto que define fundo, borda e raio de card.
2. `KpiStrip`: recebe `Kpi[]`, resolve `stat` em `stats.json`, formata número com `Intl.NumberFormat` do idioma ativo. KPI sem valor resolvido não renderiza.
3. `RoleChips`: lista de chips.
4. `DecisionCards`: até 3 cartões título + detalhe.
5. `FlowStrip`: passos em linha com seta entre eles; quebra em coluna abaixo de 640px.
6. `MediaSlot`: renderiza GIF, imagem ou vídeo (`muted`, `loop`, `playsInline`, `autoplay` só quando `prefers-reduced-motion: no-preference`). Sem `src`, renderiza placeholder discreto com o `alt` e o selo "Mídia em produção" (pt) / "Media coming soon" (en). Com `mock: true`, exibe selo "Dados fictícios" / "Mock data".
7. `CaseCard` (listagem): título, status, tagline, `KpiStrip` (até 4), `RoleChips` (até 3 primeiros), link para `/projeto/<id>`.
8. `CasePage` (substitui o conteúdo de `ProjectDetail`): cabeçalho (título, status, tagline, links), `KpiStrip`, `RoleChips`, `MediaSlot` principal, `FlowStrip` (se houver), `DecisionCards`, stack, `deepDive` dentro de `<details>` fechado por padrão, agradecimentos (se houver). Manter o carrossel de imagens existente de `getProjectImages` como galeria abaixo da mídia principal.
9. `SeecEcosystemMap`: SVG desenhado à mão com 6 nós (SSO, SGC, Oráculo, Controle, FEE, Banco do Brasil) e arestas: SSO → SGC, SSO → Oráculo, SGC → Oráculo, SGC → Controle, FEE → Banco do Brasil. SSO, SGC, Oráculo e Controle dentro de um contorno tracejado "Integrado pelo SSO" / "Integrated via SSO". Cada nó da SEEC mostra nome e `system.<sistema>.commits` e é um link focável para `/projeto/seec-<sistema>` com `aria-label`. Banco do Brasil não é link. O SVG tem `role="img"`, `<title>` e `<desc>`. Abaixo de 640px, substituir o SVG por lista de `CaseCard` compactos com uma linha "Conecta com: ..." por sistema.
10. Acessibilidade: foco visível em todos os links e botões; contraste AA nos chips e selos; animações de entrada respeitam `prefers-reduced-motion`.

### Fase 6: seções da home

1. `Hero`: adicionar `KpiStrip` com `total.commits` ("commits" / "commits"), `total.repos` ("repositórios" / "repositories"), `total.seecSystems` ("sistemas na SEEC-RN" / "systems at SEEC-RN") e KPI manual `1` ("SaaS próprio em produção" / "own SaaS in production").
2. `Projects`, nesta ordem:
   - Destaque: case `catalogofacil` em `CaseCard` grande.
   - Bloco "Ecossistema SEEC-RN": uma frase curta, `SeecEcosystemMap`.
   - Grid "Outros projetos": `semaforo-env`, `rainbow-pixel`, `curriculoclaro`, `norteia` em `CaseCard` compactos.
   - Grupo `cmv`: renderizado somente se houver case publicado. Hoje não há.
3. `Stack`: substituir pelos grupos abaixo. Incluir um item somente se comprovado por `package.json` ou `.github/workflows` de algum repositório irmão.
   - Front-end: React, TypeScript, Vite, Tailwind CSS, Zustand, Socket.IO Client, PixiJS
   - Back-end: Node.js, Express, NestJS, Prisma, PostgreSQL, Redis, Socket.IO, Colyseus
   - Autenticação e integrações: AD/LDAP, JWT, Mercado Pago, Resend, Supabase
   - Infra: Docker, GitHub Actions, Vercel, Render
4. `Experience`: adicionar entrada da CMV com `published: false` (ver Seção 5.9). Adicionar suporte a `published` no tipo `Experience` e filtrar na renderização. O contador fixo `'4'` em `Experience.tsx` deve ser calculado a partir das entradas publicadas.

## 5. Conteúdo dos cases

Fonte dos fatos: histórico de commits e READMEs dos repositórios. Não inventar métricas de uso, número de usuários ou resultados de negócio.

### 5.1 `catalogofacil` (group `destaque`, order 1, published true)

- title: `Catálogo Fácil`
- tagline: Catálogos digitais multiempresa por link e QR Code, com pedido pelo WhatsApp.
- status: Em produção
- links.url: `https://www.catalogofacil.shop/`
- repos: `cardapio-app`, `cardapio-service-ops`
- kpis: `cardapio-app.prismaModels` (models no banco), `cardapio-app.migrations` (migrations), `cardapio-app.testFiles` (arquivos de teste), `cardapio-app.adrs` (decisões registradas)
- roles: Produto e arquitetura; Multi-tenant com papéis; Assinaturas com Mercado Pago; Desenvolvimento com agentes de IA; Testes com Vitest
- decisions:
  - Carrinho termina no WhatsApp / A loja confirma valor, prazo e pagamento no próprio canal
  - Operação do plano MAX em serviço separado / Pedido, kanban, estoque e KDS no schema `ops`
  - Estoque reserva na entrada, baixa no aceite / Evita vender o que já está prometido
- flow: Vitrine; Sacola; WhatsApp da loja; (MAX) Pedido; Kanban; Cozinha (KDS)
- stack: React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Prisma, PostgreSQL, Supabase Storage, Mercado Pago, Resend
- media: imagens existentes em `src/assets/projetos/catalogofacil/` (mock false, é produto próprio)
- deepDive: texto atual de `longDescription`, mais um parágrafo "Como trabalho com IA": o desenvolvimento usa agentes (Claude Code) guiados por `CLAUDE.md`, regras por pasta, skills de fluxo, ADRs em `docs/decisoes` e testes como trava; o agente aparece como autor de parte dos commits.
- acknowledgments: manter o agradecimento atual à Flávia Regina.

### 5.2 `seec-sso` (group `seec`, order 1, published true)

- title: `SSO · Login central`
- tagline: Login único dos sistemas da SEEC/GPD, autenticado no Active Directory.
- status: Uso interno · SEEC-RN
- repos: `sso-api`, `sso-app`
- kpis: `system.sso.commits` (commits meus), `system.sso.prismaModels` (models), `sso-api.workflows` (pipelines de CI/CD), manual `2` (sistemas integrados)
- roles: Autor principal; NestJS 11 e Prisma 7; AD/LDAP; CI/CD homologação e produção; Backup e restore do banco; Testes e2e
- decisions:
  - Um login para todos os sistemas / Authorize, token e sessão no lugar de login por sistema
  - Branch define o ambiente / `development` publica em homologação, `main` em produção
  - Restauração testada / Backup do banco com script de teste de restore
- flow: Sistema (SGC ou Oráculo); SSO authorize; Active Directory; Token; Sessão
- stack: NestJS, Prisma, PostgreSQL, Passport LDAP, React, Vite, Docker
- media: nenhuma (MediaSlot com placeholder)

### 5.3 `seec-sgc` (group `seec`, order 2, published true)

- title: `SGC · Gerenciamento de chamados`
- tagline: Fila de suporte em tempo real para a equipe técnica da secretaria.
- status: Uso interno · SEEC-RN
- repos: `sgc-api`, `sgc-app`
- kpis: `system.sgc.commits` (commits meus), `system.sgc.prismaModels` (models), `system.sgc.migrations` (migrations), `system.sgc.months` (meses no projeto)
- roles: Presença em tempo real; Login AD/LDAP; Nota de boas práticas; Passagem de chamado; Avisos gerais; Integração com Oráculo
- decisions:
  - Presença dos técnicos no Redis / Snapshot e eventos via Socket.IO no dashboard
  - Chat só do responsável / Resto da equipe com leitura liberada
  - Nota de qualidade v1 → v3 / Critérios, primeiro contato e palavra nova
- flow: Solicitante abre chamado; Fila em tempo real; Técnico aceita ou recusa; Atendimento com chat; Nota de boas práticas
- stack: NestJS, Prisma, PostgreSQL, Redis, Socket.IO, React, Zustand, Tailwind CSS
- media: placeholder com `alt` "Fila de atendimento com dados fictícios", `mock: true`, sem `src`

### 5.4 `seec-oraculo` (group `seec`, order 3, published true)

- title: `Oráculo · Base de soluções`
- tagline: Tutoriais e resoluções do suporte, consultados direto pelo SGC.
- status: Uso interno · SEEC-RN
- repos: `oraculo`
- kpis: `system.oraculo.commits` (commits meus), `oraculo.workflows` (pipelines de CI/CD)
- roles: Tutoriais em Markdown; Diagramas e imagens; Rotas de integração com o SGC; CI/CD no padrão do SGC
- decisions:
  - Conteúdo em Markdown / Tutoriais com imagens, diagramas e guia de IA
  - Imagens com origem validada / A URL da imagem é conferida antes de exibir
- flow: Técnico no SGC; Consulta ao Oráculo; Resolução exibida no chamado
- stack: Express, Prisma, PostgreSQL, React, Tailwind CSS
- media: placeholder, `mock: true`

### 5.5 `seec-controle` (group `seec`, order 4, published true)

- title: `Controle · Estações de trabalho`
- tagline: Mapa de setores, ilhas e equipamentos, com etiquetas QR impressas pelo navegador.
- status: Uso interno · SEEC-RN
- repos: `back-controle`, `front-controle`
- kpis: `system.controle.commits` (commits meus), `system.controle.prismaModels` (models), `system.controle.migrations` (migrations)
- roles: CRUD de setores, ilhas e equipamentos; Importação do OCS; Impressão Niimbot via Web Bluetooth; Permissões por perfil; Auditoria de ações; API consultada pelo SGC
- decisions:
  - Etiqueta impressa do navegador / Web Bluetooth com impressão em massa e prévia em grade
  - Toda ação auditada / Permissões por perfil e página de auditoria
  - Inativação em cascata / Desativar setor ou ilha desvincula os equipamentos
- flow: Importar inventário; Vincular a setor e ilha; Gerar QR; Imprimir etiqueta; SGC consulta o equipamento
- stack: Express, Prisma, PostgreSQL, React, shadcn/ui, TanStack Query, Web Bluetooth
- media: placeholder com `alt` "Impressão de etiqueta QR com dados fictícios", `mock: true`

### 5.6 `seec-fee` (group `seec`, order 5, published true)

- title: `FEE · Movimentação financeira das escolas`
- tagline: Extratos, saldos e relatórios financeiros das escolas estaduais.
- status: Uso interno · SEEC-RN
- repos: `back-fee`, `front-fee`
- kpis: `system.fee.commits` (commits meus), `system.fee.months` (meses no projeto)
- roles: Integração com Banco do Brasil; Relatórios com filtros e CSV; QR Code da nota fiscal; Renovação de sessão
- decisions:
  - Uma tabela para cinco telas / `TabelaGenerica` eliminou a duplicação do painel admin
  - Sessão renovada sem relogin / Refresh token no front e no back
  - CPF e CNPJ intactos / Zeros à esquerda preservados nos relatórios
- flow: Banco do Brasil; Extrato e saldo; Filtros por histórico; Relatório; Exportação CSV
- stack: Express, Prisma, PostgreSQL, React, Vite
- media: nenhuma. Não usar captura de tela deste sistema.

### 5.7 `semaforo-env` (group `outros`, order 1, published true)

- title: `Semáforo Env`
- tagline: Extensão do VS Code que troca perfis do `.env` e sobe os serviços num painel só.
- status: Publicado no VS Code Marketplace
- links.marketplace: `https://marketplace.visualstudio.com/items?itemName=arabella-dev.semaforo-env`; links.github: `https://github.com/pedrogamadev/env-profile-switcher` (respeitar Restrição 8)
- repos: `semaforo-env`
- kpis: `semaforo-env.commits` (commits)
- roles: Autor único; Extensão VS Code; UX de ferramenta de dev
- decisions:
  - Freio de mão / Cancela `prisma migrate dev` apontado para o banco da equipe
  - Organização automática do `.env` / Detecta alternativas comentadas e monta os grupos
- stack: TypeScript, VS Code Extension API
- media: copiar `../env-profile-switcher/media/demo.gif` para `src/assets/projetos/semaforo-env/demo.gif` (mock false)

### 5.8 `rainbow-pixel` (group `outros`, order 2, published true)

- title: `Rainbow Pixel`
- tagline: Tiro tático 2D multiplayer no navegador, 2v2, com paredes destrutíveis.
- status: Em desenvolvimento · marco 0.3
- repos: `rainbow-pixel`
- kpis: `rainbow-pixel.commits` (commits), manual `3` (marcos entregues)
- roles: Servidor autoritativo; Rede em tempo real; Bots; Monorepo
- decisions:
  - Servidor autoritativo / Colyseus valida movimento e tiro
  - Bots completam a sala / Partida começa mesmo sem 4 jogadores
- flow: 0.1 Fundação; 0.2 Movimento em rede; 0.3 Tiro
- stack: TypeScript, PixiJS, React, Colyseus, Express, Prisma, Supabase
- media: placeholder

### 5.9 CMV (group `cmv`, published false)

Criar três arquivos de case com `published: false` e campos de texto preenchidos com `PREENCHER`:

- `cmv-financeiro`: title `CMV · Financeiro das lojas`
- `cmv-catalogo`: title `CMV · Catálogo de varejo`
- `cmv-gestao-entrega`: title `CMV · Gestão do time terceirizado e QA do delivery`

Regras para todos: `repos: []`, `kpis` com `value: 'PREENCHER'`, mídia `mock: true` sem `src`.
Entrada de experiência da CMV com `published: false`: role `Desenvolvedor Full Stack`, company `CMV Atacado · distribuidora de maquiagem`, period `PREENCHER — ago/2026`, description `PREENCHER`.

### 5.10 `curriculoclaro` e `norteia` (group `outros`, orders 3 e 4, published true)

Migrar do modelo atual. Tagline a partir da `description` atual, reduzida para até 120 caracteres. `status` atual. KPIs: nenhum (KpiStrip não renderiza). Roles: até 3, derivados das tags atuais. `longDescription` vira `deepDive`. Manter agradecimento do NorteIa.

## 6. CLAUDE.md do repositório

Criar `CLAUDE.md` na raiz com as regras permanentes:

- Conteúdo de projeto mora em `src/data/cases/`, um arquivo por case, tipos em `types.ts`.
- Limites da Restrição 10 e a regra `PREENCHER`.
- Mídia de SEEC e CMV somente com dados fictícios (`mock: true`).
- Números vêm de `src/data/stats.json`, atualizado com `npm run stats` (somente local).
- Todo texto em PT-BR e EN.
- Superfícies de card somente via `Surface`.
- Conventional Commits em PT-BR.

## 7. Verificação final

1. `npm run stats`, `npm run validate`, `npm run lint`, `npm run build` sem erros.
2. `npm run dev` e conferir sem erros no console: `/`, `/projeto/catalogofacil`, `/projeto/seec-sgc`, `/projeto/seec-sso`, `/projeto/cmv-financeiro` (deve cair em `NotFound`), `/rota-inexistente`.
3. Conferir em 375px e 1280px: mapa da SEEC vira lista em telas estreitas; KPIs não quebram; chips quebram linha.
4. Alternar idioma e conferir que nenhum texto novo ficou só em PT-BR.
5. Navegar só com teclado pelo mapa da SEEC e pelos cards.
6. Conferir que `stats.json` não contém e-mails nem nomes.
7. Mudar temporariamente `published` de `cmv-financeiro` para `true`, rodar `npm run validate`, confirmar que falha por `PREENCHER` e reverter.

## 8. Resultado esperado

- Branch `refactor/portfolio-enxuto` com um commit por fase, sem push.
- Home com KPIs no hero, Catálogo Fácil em destaque, mapa clicável da SEEC com 5 sistemas e grid de outros projetos.
- Página de case no formato: cabeçalho, KPIs, papel, mídia, fluxo, decisões e deep dive recolhido.
- Cases da CMV prontos e ocultos, publicáveis trocando `published` e preenchendo os campos.
- Ao terminar, listar: arquivos criados e removidos, valores gerados no `stats.json` comparados com a tabela da Fase 4, e as mídias que ficaram como placeholder.
