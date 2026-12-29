# DESIGN.md — AXIS Human Performance Design System

Especificação oficial do sistema visual da **AXIS HUMAN PERFORMANCE LTDA.** (`CNPJ 67.828.408/0001-27` — Maringá / PR).

---

## 1. Paleta Unificada (WCAG AA+ Verificado)

### Dark Mode — Obsidian Espresso (Padrão)
| Token | Valor | Contraste / Uso |
| :--- | :--- | :--- |
| `--bg-primary` | `#12100D` | Fundo principal (espresso quente alinhado à sede e ao selo) |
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
5. **`#footer` (`Footer.jsx`)** — Rodapé compacto de 3 colunas com contatos reais (WhatsApp, E-mail, Instagram, Horário).

---

## 3. Componentes-Chave & Identidade
- **Selo Oficial**: `public/brand/axis-seal.png` (favicon, JSON-LD, `NavBar`, `Footer`, `DiagnosisModal`, `ReportPreview`).
- **`AxisSymbol.jsx`**: SVG nativo que lê `--gold-light`, `--gold-primary` e `--gold-dark` diretamente (marca d'água editorial).
- **`AxisIcons.jsx`**: Ícones SVG minimalistas (`strokeWidth={1.5}`).
- **`DiagnosisModal.jsx`**: Fluxo executivo em 2 etapas com cabeçalho e rodapé fixos, validação inline, `overscroll-contain`, `color-scheme` e envio estruturado para o WhatsApp oficial.
- **`CommandPalette.jsx`**: Atalho `Ctrl+K` / `⌘+K` que navega e ativa automaticamente a aba certa dentro dos Hubs.
- **`SectionRail.jsx`**: Índice lateral de 5 itens no desktop (`2xl+`).
- **`ScrollToTop.jsx`**: Botão flutuante com anel de progresso adaptado a `safe-area-inset-bottom`.

---

## 4. Motion Tokens & Regras Mobile-Native
- Escala de duração: `--duration-instant` (`120ms`), `--duration-quick` (`180ms`), `--duration-normal` (`280ms`), `--duration-slow` (`420ms`).
- Curvas: `--ease-out-expo`, `--ease-out-quart`, `--ease-spring`.
- Viewport dinâmica (`dvh`), inputs `text-base sm:text-sm` (evita auto-zoom no iOS), alvos de toque ≥ `40px`/`44px`, `safe-area-inset-bottom`, `-webkit-tap-highlight-color: transparent`.
- Respeito global a `@media (prefers-reduced-motion: reduce)`.
