# CLAUDE.md

Portfólio em React 19 + Vite + TypeScript + Tailwind 4 + framer-motion + react-router-dom. Deploy na Vercel (`vercel.json` faz o rewrite de SPA).

## Conteúdo de projetos (cases)

- Cada case mora em `src/data/cases/<id>.ts`, um arquivo por case. Tipos em `src/data/cases/types.ts`; lista e helpers (`getPublishedCases`, `getCase`) em `src/data/cases/index.ts`.
- Arquivos de case são dados puros: sem imports do Vite. Mídia usa `src` relativo a `src/assets/projetos/`.
- `published: false` nunca aparece: nem em listagem, nem em rota (cai em `NotFound`).
- Campo ainda sem conteúdo leva o texto `PREENCHER`. Case publicado com `PREENCHER` em qualquer campo quebra o build. Para publicar um case oculto, preencha todos os campos e troque `published` para `true`.
- Limites por case, verificados por `npm run validate` (que roda antes do build):
  - `tagline` com até 120 caracteres;
  - até 4 KPIs e até 6 chips de papel;
  - até 3 decisões, com título de até 60 caracteres e detalhe de até 90;
  - `deepDive` é opcional e sempre fica recolhido.
- Mídia de sistemas da SEEC e da CMV só com dados fictícios e `mock: true`. Nunca usar captura de tela com dado real de sistema interno.
- Não incluir link de GitHub de repositório privado. Não incluir e-mails de terceiros, nomes de colegas (fora os agradecimentos já existentes) nem números de commits de outras pessoas.

## Números

- Números vêm de `src/data/stats.json`, referenciados no KPI por `stat` (`<repo>.<campo>`, `system.<sistema>.<campo>`, `group.<grupo>.<campo>`, `total.<campo>`). KPI manual usa `value`.
- `stats.json` é gerado por `npm run stats` (`scripts/collect-stats.mjs`). O script lê os repositórios irmãos em `../`, por isso só roda localmente e nunca no build. Depois de rodar, commite o JSON.
- Não inventar métricas de uso, número de usuários ou resultados de negócio.

## Texto e visual

- Todo texto existe em PT-BR e EN (`Localized`). PT-BR é a fonte; EN é tradução fiel.
- Superfícies de card só via `src/components/ui/Surface.tsx` (`variant: 'solid' | 'raised'`). Não definir fundo, borda ou raio de card em outro lugar.
- Manter os tokens de `src/index.css`. Foco visível e `prefers-reduced-motion` (via `MotionConfig`) já estão configurados globalmente.

## Fluxo

- Commits pequenos em Conventional Commits, em PT-BR (ex.: `feat(cases): ...`, `fix(deploy): ...`, `chore(conteudo): ...`).
- Antes de commitar: `npm run validate`, `npm run lint` e `npm run build`.
