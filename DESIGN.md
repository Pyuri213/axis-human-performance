<<<<<<< HEAD
# DESIGN.md — AXIS Human Performance Design System

Especificação oficial do sistema visual da **AXIS HUMAN PERFORMANCE LTDA.** (`CNPJ 67.828.408/0001-27` — Maringá / PR).

---

## 1. Paleta Unificada (WCAG AA+ Verificado)

### Dark Mode — Obsidian Espresso (Padrão)
| Token | Valor | Contraste / Uso |
| :--- | :--- | :--- |
| `--bg-primary` | `#12100D` | Fundo principal (espresso quente alinhado à sede) |
| `--bg-secondary` | `#1A1612` | Superfícies elevadas e janelas do sistema |
| `--bg-elevated` | `#231E19` | Inputs, trilhas de abas e hover discreto |
| `--text-primary` | `#F5F0E8` | Títulos e texto principal |
| `--text-secondary` | `#BFB4A6` | Corpo de texto editorial |
| `--text-muted` | `#A39788` | Metadados (`~6.2:1` em `#12100D` / `~5.7:1` em `#1A1612`) |
| `--gold-primary` | `#C9A675` | Champagne Bronze — acento único |
| `--cta-bg` / `--cta-text` | `#C9A675` / `#14110E` | Botão primário (`~7.9:1`) |
| `--negative-accent` | `#C48876` | Argila suave (harmonizada ao bronze) |
| `--positive-accent` | `#95A888` | Oliva bronzeado (harmonizado ao bronze) |

### Light Mode — Linho Quente Arquitetônico
| Token | Valor | Contraste / Uso |
| :--- | :--- | :--- |
| `--bg-primary` | `#F6F2EB` | Papel arquitetônico quente |
| `--bg-secondary` | `#FFFFFF` | Superfícies limpas |
| `--bg-elevated` | `#EDE7DD` | Inputs e trilhas de abas |
| `--text-primary` | `#191511` | Títulos de alto contraste |
| `--text-secondary` | `#4D453B` | Corpo editorial |
| `--text-muted` | `#5C5347` | Metadados (`~6.7:1` em `#F6F2EB` / `~6.1:1` em `#EDE7DD`) |
| `--gold-primary` | `#876335` | Bronze profundo (contraste AA+ no claro) |
| `--cta-bg` / `--cta-text` | `#191511` / `#F6F2EB` | Botão primário (`~16:1`) |
| `--negative-accent` | `#8F4E3D` | Argila profunda |
| `--positive-accent` | `#466041` | Oliva profundo |

---

## 2. Arquitetura Enxuta (5 Seções)
1. **`#hero` (`Hero.jsx`)** — Split editorial visível na primeira dobra (mobile e desktop).
2. **`#sistema` (`PlatformHub.jsx`)** — Hub com abas: *Radar 5 Eixos*, *Entregáveis Reais*, *Auto-Avaliação (60s)*.
3. **`#estrategia` (`StrategyHub.jsx`)** — Hub com abas: *Os 3 Pilares*, *Metodologia (6 Etapas) + Seletor de Cenário*, *Antes & Depois + 4 Fases*.
4. **`#faq` (`ExecutiveFAQ.jsx`)** — Acordeão executivo + CTA final integrado.
5. **`#footer` (`Footer.jsx`)** — Rodapé compacto de 3 colunas.

---

## 3. Componentes-Chave
- **`AxisSymbol.jsx`**: SVG nativo que lê `--gold-light`, `--gold-primary` e `--gold-dark` diretamente (zero distorção de filtro no Light Mode).
- **`AxisIcons.jsx`**: Ícones SVG minimalistas (`strokeWidth={1.5}`).
- **`CommandPalette.jsx`**: Atalho `Ctrl+K` / `⌘+K` que navega e ativa automaticamente a aba certa dentro dos Hubs.
- **`SectionRail.jsx`**: Índice lateral de 5 itens no desktop (`2xl+`).
- **`ScrollToTop.jsx`**: Botão flutuante com anel de progresso adaptado a `safe-area-inset-bottom`.
=======
# DESIGN.md — AXIS Human Performance

Diretrizes de **Design Engineering**, **Motion** e **Mobile-Native** consolidadas a partir de `tasteskill.dev`, `transitions.dev`, `reactbits.dev` e `emilkowalski/skills`.

---

## 1. Identidade Visual (*Obsidian & Champagne Gold*)

- **Modo Dark (padrão):**
  - `--bg-primary`: `#070709`
  - `--bg-secondary`: `#101015`
  - `--text-primary`: `#f5f5f7`
  - `--gold-primary`: `#cfaf82`
- **Modo Light:**
  - `--bg-primary`: `#f7f7fa`
  - `--bg-secondary`: `#ffffff`
  - `--text-primary`: `#111116`
  - `--gold-primary`: `#9a7a4f`
- **Regra Anti-Genérico:**
  - Evitar bordas sólidas duras em superfícies elevadas; preferir `--border-card` semitransparente + `--shadow-card`.
  - Manter hierarquia tipográfica limpa e `tabular-nums` em métricas, percentuais e scores.

---

## 2. Escala de Motion Tokens (`src/index.css`)

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--duration-instant` | `120ms` | Feedback imediato (press/tap, micro-hovers) |
| `--duration-quick` | `180ms` | Backdrop de modal, drawer mobile, troca de cor |
| `--duration-normal` | `280ms` | Acordeão FAQ, painel de modal, troca de etapa do Quiz |
| `--duration-slow` | `420ms` | Revelações principais de seção |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entradas e expansões fluidas |
| `--ease-out-quart` | `cubic-bezier(0.25, 1, 0.5, 1)` | Opacidade, cores e bordas |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Confirmações (ex: checkmark de sucesso) |

### Regras de Performance de Animação
- Animar apenas propriedades amigáveis à GPU (`transform`, `opacity`, `border-color`, `background-color`).
- Evitar `transition-all` e `filter: blur(...)` em blocos grandes de texto/imagem.
- Respeitar sempre `@media (prefers-reduced-motion: reduce)` em CSS e `gsap.matchMedia()` em GSAP.

---

## 3. Regras Mobile-Native

- **Viewport:** Usar `dvh` (`min-h-dvh`, `max-h-[92dvh]`) em vez de `vh` para evitar saltos com a barra do navegador no iOS/Android.
- **Inputs sem auto-zoom no iOS:** Campos `<input>`, `<select>` e `<textarea>` devem ter `text-base` (`16px`) em telas mobile (`text-base sm:text-sm`).
- **Sem *sticky hover*:** Efeitos de hover com spotlight ou deslocamento devem ser restritos a `@media (hover: hover) and (pointer: fine)` ou `lg:hover:*`.
- **Feedback Tátil:** Botões e opções interativas devem aplicar `active:scale-[0.97]` ou `active:scale-[0.985]` e `-webkit-tap-highlight-color: transparent`.

---

## 4. Checklist de Auditoria Visual (`1440px` / `768px` / `390px`)

- [ ] Nenhum overflow horizontal (`overflow-x: clip`).
- [ ] Margens e paddings simétricos nos 3 breakpoints.
- [ ] Contraste adequado nos modos **Dark** e **Light**.
- [ ] Modal fecha por botão, clique no backdrop e tecla `Escape`, travando o scroll do `body`.
- [ ] `prefers-reduced-motion: reduce` desativa loops contínuos e animações de entrada.
>>>>>>> origin/main
