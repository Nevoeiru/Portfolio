# Portfólio

Projeto base em **React + Vite (JavaScript/JSX)** configurado com arquitetura modular e pronto para hospedagem contínua na **Vercel** via **GitHub**.

## Comandos

```bash
npm run dev      # Inicia o servidor de desenvolvimento (http://localhost:5173)
npm run build    # Gera a build de produção em dist/
npm run preview  # Pré-visualiza a build de produção localmente
npm run lint     # Executa o ESLint em todo o projeto
```

> **Nota (Windows PowerShell):** Caso a política de execução bloqueie `npm.ps1`, utilize `npm.cmd` (ex.: `npm.cmd run dev`).

## Filosofia de Arquitetura

As regras completas e o checklist pré-entrega estão documentados em [`docs/DIRETRIZES_DESENVOLVIMENTO.md`](./docs/DIRETRIZES_DESENVOLVIMENTO.md) (e resumidos em [`AGENTS.md`](./AGENTS.md)):

- **Modularidade estrita:** 1 componente, hook, utilitário ou ícone por arquivo, exportados via `index.js` com extensões explícitas.
- **Arquivos enxutos:** limite máximo de 500 linhas por arquivo, com preferência por submódulos pequenos e especializados.
- **CSS modular puro (sem Tailwind):** tokens em `src/styles/variables.css`, um `.css` dedicado por componente/seção e classes sempre com namespace contextual (sem classes genéricas como `.container`, `.title`, `.card`, `.btn`).
- **Ícones lineart:** SVGs individuais em `src/components/icons/` com traço fino (`fill="none"`, `stroke="currentColor"`, `strokeWidth` entre `1.8` e `2`), sem estrelas de 4 pontas.
- **Dados desacoplados:** conteúdo em português (`pt-BR`) separado da camada visual em `src/data/`.

## Aliases Configurados (`vite.config.js` e `jsconfig.json`)

- `@` → `src`
- `@components` → `src/components`
- `@icons` → `src/components/icons`
- `@sections` → `src/sections`
- `@styles` → `src/styles`
- `@hooks` → `src/hooks`
- `@utils` → `src/utils`
- `@data` → `src/data`
- `@assets` → `src/assets`

## Deploy na Vercel via GitHub

O projeto já está preparado com `vercel.json` (framework `vite`, saída `dist`, rewrite SPA para `/index.html`, headers de cache/segurança), `engines.node` (`24.x`) no `package.json` e CI em `.github/workflows/ci.yml` (rodando `npm run lint` e `npm run build` em cada push ou pull request para `main`).

Para ativar o deploy automático na Vercel:

1. Acesse [vercel.com/new](https://vercel.com/new) e entre com sua conta GitHub.
2. Importe o repositório `Nevoeiru/Portfolio`.
3. A Vercel detectará automaticamente o preset **Vite** (`npm run build` e diretório `dist` definidos no `vercel.json`).
4. Clique em **Deploy**. A partir daí:
   - Cada `git push` na branch `main` publica automaticamente em produção.
   - Cada Pull Request gera automaticamente uma URL de Preview Deployment.

### Variáveis de Ambiente

Use [`.env.example`](.env.example) como referência para variáveis expostas ao cliente (prefixadas com `VITE_`). Quando precisar adicioná-las em produção ou preview, cadastre os mesmos nomes em **Vercel → Project Settings → Environment Variables**.
