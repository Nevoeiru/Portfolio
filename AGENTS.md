# Diretrizes do Repositório — Portfólio

Antes de criar ou alterar qualquer arquivo neste projeto, leia e siga obrigatoriamente o documento canônico:
- [`docs/DIRETRIZES_DESENVOLVIMENTO.md`](./docs/DIRETRIZES_DESENVOLVIMENTO.md)

## Resumo Operacional das 7 Regras de Ouro

1. **React 100% Declarativo (`.jsx`)**: Componentes funcionais e hooks; nunca gere HTML via strings (`innerHTML`) em arquivos `.js`.
2. **Modularidade Estrita (SRP)**: Cada componente, modal, seção ou hook executa uma única responsabilidade especializada (sem *over-engineering*).
3. **Teto de 500 Linhas**: Nenhum arquivo pode passar de 500 linhas; divida proativamente ao atingir 350–400 linhas.
4. **Um Arquivo para Cada Coisa + Barrels**: 1 componente visual/hook por arquivo, exportado via `index.js` na respectiva pasta sempre com extensões explícitas (`.jsx`, `.js`).
5. **Vanilla CSS Modular (Sem Tailwind)**: Um `.css` dedicado por componente/seção usando tokens de `src/styles/variables.css`. **Proibido** criar classes genéricas (`.container`, `.title`, `.card`, `.btn`); use sempre prefixo/namespace contextual (ex.: `.portfolio-container`, `.starter-hero__title`).
6. **Ícones Exclusivamente Lineart SVG**: `fill="none"`, `stroke="currentColor"`, `strokeWidth="1.8"` a `2`, `strokeLinecap="round"`, `strokeLinejoin="round"`.
7. **Zero Estrelas de 4 Pontas**: Nunca utilize estrelas de 4 pontas em ícones, badges, logotipos ou ornamentos.

## Idioma e Dados

- A interface do portfólio é exclusivamente em **português (`pt-BR`)**.
- Mantenha textos e dados estruturados desacoplados em `src/data/`.

## Validação Obrigatória

- Sempre valide as alterações com `npm run lint` e `npm run build` antes de concluir.
- **Windows PowerShell**: se a `ExecutionPolicy` bloquear `npm.ps1`, execute sempre `npm.cmd run lint` e `npm.cmd run build`.
