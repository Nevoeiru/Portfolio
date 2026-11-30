# Diretrizes de Desenvolvimento e Arquitetura — Portfólio

**Documento Vivo de Engenharia de Software e Melhores Práticas**  
*Baseado nas regras de arquitetura do Omnitome e nos padrões consolidados da indústria (React Core Docs, Clean Architecture, W3C WCAG, CSS Modular).*

---

## 1. Objetivo e Filosofia

Este documento serve como bússola definitiva para qualquer desenvolvedor ou assistente de IA que construa ou evolua este **Portfólio**.  
O objetivo central é **prevenir retrabalho**, **eliminar débito técnico na raiz** e **garantir manutenibilidade perpétua**, evitando rodadas extensas de refatoração no futuro.

A interface deste projeto é desenvolvida exclusivamente em **português (`pt-BR`)**, com dados e textos estruturados desacoplados em `src/data/`.

---

## 2. As 7 Regras de Ouro do Portfólio (Fundamentos Inegociáveis)

### Regra 1: O Frontend é 100% REACT Declarativo
- Todo código de interface com o usuário deve ser escrito em **React puro** (`.jsx`), utilizando componentes funcionais, hooks (`useState`, `useEffect`, `useCallback`, `useRef`) e fluxo de dados unidirecional.
- **PROIBIÇÃO EXPRESSA**: Concatenação manual de strings HTML (`innerHTML = \`<div>...</div>\``) em arquivos `.js` utilitários para criar interfaces. Qualquer elemento visual pertencente à UI deve nascer e viver como componente React.

### Regra 2: Modularidade Estrita e Responsabilidade Única (SRP)
- Cada componente deve executar **uma e apenas uma função especializada**.
- Se um componente começa a gerenciar layout, controles flutuantes, cálculos e eventos complexos simultaneamente, ele **deve** ser dividido em sub-módulos menores.
- Hooks de lógica devem ser desacoplados da renderização visual (`src/hooks/`).
- Tomar cuidado para não realizar *over-engineering* ou *over-componentization*. Essas regras existem para otimizar a clareza e a manutenção dos componentes, devendo ser aplicadas com bom senso.

### Regra 3: Teto de Complexidade (Máximo 500 Linhas por Arquivo)
- Nenhum arquivo deve ultrapassar **500 linhas** de código.
- Arquivos que se aproximem de **350–400 linhas** devem ser proativamente divididos em sub-componentes ou helpers utilitários antes de ultrapassarem o limite.

### Regra 4: Um Novo Arquivo para Cada Coisa
- **Nunca** declare mais de um componente visual relevante no mesmo arquivo.
- Todo componente React, modal, barra de navegação, botão interativo, card, seção ou hook customizado **deve ter seu próprio arquivo dedicado**.
- *Esclarecimento sênior*: Pequenas constantes de configuração ou micro-helpers de 2–3 linhas que pertençam estritamente àquele componente podem residir no mesmo arquivo, evitando fragmentação excessiva desnecessária (*folder fatigue*).
- Use índices barrel (`index.js`) em cada pasta para exportar componentes e módulos de forma limpa e organizada, sempre com extensões explícitas (`.jsx`, `.js`).

### Regra 5: Múltiplos Arquivos CSS Dedicados e Proibição de Tailwind
- **Não use Tailwind CSS**. O portfólio possui linguagem visual própria, artesanal e consistente.
- Crie múltiplos arquivos Vanilla CSS desacoplados (`NomeDoComponente.css`), associados a cada sub-módulo, componente ou seção.
- Utilize variáveis CSS nativas (`--color-*`, `--font-*`, `--space-*`, `--radius-*`) definidas em `src/styles/variables.css`.
- **Blindagem Obrigatória contra Colisões**: Como o Vanilla CSS compartilha escopo global, **é proibido criar classes genéricas** como `.title`, `.card`, `.btn` ou `.container`. Todas as classes devem ter namespace contextual do componente ou do projeto (ex.: `.portfolio-container`, `.starter-hero__title`, `.project-card__badge`).

### Regra 6: Padrão Exclusivo de Ícones Lineart SVG
- Todos os ícones devem seguir a estética **Lineart**:
  - `fill="none"`
  - `stroke="currentColor"`
  - `strokeWidth="1.8"` a `2`
  - `strokeLinecap="round"` e `strokeLinejoin="round"`
- Não misture ícones preenchidos (*filled/solid*) com ícones lineart.

### Regra 7: Proibição Estrita de Estrelas de 4 Pontas
- **NUNCA** use estrelas de 4 pontas em nenhum ícone, badge, logotipo ou ornamento.
- Sempre que houver necessidade de um símbolo decorativo, marca de qualidade, logo ou marcador geométrico, utilize exclusivamente ícones lineart geométricos próprios do portfólio (sem estrelas de 4 pontas).

---

## 3. Padrões de Engenharia de Software e Robustez do Código

### 3.1. "O DOM é Consequência do Estado, Nunca a Fonte da Verdade" (*Single Source of Truth*)
- **Nunca armazene dados de negócio ou lógica no DOM** através de `element.setAttribute('data-xxx', ...)` para posterior leitura via `getAttribute`.
- O estado deve viver exclusivamente no React (`useState`, `useReducer`, contextos ou props).
- O DOM gerado é apenas a projeção visual desse estado.
- Quando o usuário interagir com a tela, o manipulador de eventos deve atualizar o **estado React**, e o React atualizará o DOM de maneira previsível.

### 3.2. Tolerância a Falhas em Props e Prevenção de "Tela Branca"
- Qualquer componente deve ser capaz de renderizar sem quebrar (*crash*), mesmo que suas props sejam omitidas ou venham vazias:
  ```jsx
  // BOA PRÁTICA: Valores padrão, coalescência nula e encadeamento opcional
  export function ProjectCard({
    project = {},
    isFeatured = false,
    onSelect,
  }) {
    const title = project?.title ?? 'Projeto sem título';
    const summary = project?.summary ?? '';
    const tags = project?.tags ?? [];

    return (
      <article className={isFeatured ? 'project-card project-card--featured' : 'project-card'}>
        <h3 className="project-card__title">{title}</h3>
        {summary ? <p className="project-card__summary">{summary}</p> : null}
        {tags.length > 0 ? (
          <ul className="project-card__tags">
            {tags.map((tag) => (
              <li key={tag} className="project-card__tag">{tag}</li>
            ))}
          </ul>
        ) : null}
        {onSelect ? (
          <button type="button" className="project-card__action" onClick={() => onSelect(project)}>
            Ver detalhes
          </button>
        ) : null}
      </article>
    );
  }
  ```
- Use sempre operador de coalescência nula (`??`) e encadeamento opcional (`?.`).

### 3.3. Ciclo de Vida e Limpeza Estrita de Efeitos (*Zero Memory Leaks*)
- Listeners esquecidos, observers ou timers ativos degradam a experiência e causam vazamentos de memória.
- Todo `addEventListener`, `IntersectionObserver`, `ResizeObserver`, `setTimeout` ou `setInterval` dentro de `useEffect` **deve obrigatoriamente** retornar uma função de limpeza (*clean-up*):
  ```jsx
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);
  ```

---

## 4. Performance e Acessibilidade (Padrões W3C / Web Vitals)

1. **Contenção de Renderização (`contain: layout style`)**:
   - Seções da página, cards pesados e blocos visuais complexos devem declarar `contain: layout style` no CSS para isolar recálculos de layout e manter interações fluidas.
2. **Acessibilidade Mandatória**:
   - Todo `<button>` interativo sem texto visível deve conter `aria-label` e `title`.
   - SVGs decorativos devem conter `aria-hidden="true"`.
   - Utilize HTML semântico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) e preserve o indicador `:focus-visible`.
3. **Navegação por Teclado**:
   - Modais, drawers e popovers flutuantes devem fechar ao pressionar a tecla `Escape` e restaurar o foco de forma previsível.

---

## 5. Checklist de Validação Pré-Entrega

Antes de concluir qualquer tarefa ou realizar commit:
- [ ] **1. React Puro**: O novo recurso foi escrito em `.jsx` sem strings HTML em arquivos `.js`?
- [ ] **2. Single Source of Truth**: Os dados fluem por estado/props React em vez de atributos do DOM?
- [ ] **3. Arquivos Menores**: Nenhum arquivo modificado/criado ultrapassou 500 linhas?
- [ ] **4. Novo Arquivo por Função**: Foi criado um arquivo novo para cada componente visual, modal ou hook, e atualizado o `index.js` da pasta com extensão explícita?
- [ ] **5. CSS com Namespace**: As classes CSS usam prefixo contextual do componente/projeto (sem nomes genéricos como `.title`, `.card`, `.btn`, `.container`) e sem Tailwind?
- [ ] **6. Ícones**: Todos os ícones são lineart (`strokeWidth` entre `1.8` e `2`) e nenhuma estrela de 4 pontas foi utilizada?
- [ ] **7. Props Seguras**: O componente tolera props vazias ou indefinidas sem quebrar a tela (`??` / `?.`)?
- [ ] **8. Clean-up de Efeitos**: Todo `useEffect` com listeners, observers ou timers possui retorno de limpeza?
- [ ] **9. Lint, Build e Testes**: `npm run lint` e `npm run build` (e a suíte de testes, quando configurada) executaram e passaram 100%?
- [ ] **10. Console DevTools**: Foi verificado no navegador que não há warnings ou erros no console?
