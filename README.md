# shadcn-web

Open-source (MIT), zero-account `shadcn`-compatible Web Components registry built directly on **Vercel UI SDK (`@ui-sdk/web` + `@ui-sdk/core`)**, **Tailwind CSS v4**, and the **8 official shadcn structural styles** (`Vega`, `Nova`, `Maia`, `Lyra`, `Mira`, `Luma`, `Sera`, `Rhea`).

- **Zero React & Zero Lit runtime** — native Light DOM custom elements that progressively enhance server-rendered HTML (`render.php`, WordPress, HTMX, FastAPI/Rails/Laravel, plain HTML) and work natively in React 19, Vue, and Svelte.
- **111 UI components (115 manifests)** —
  - **53 `@ui-sdk/web` primitives** (100% of `@ui-sdk/web` UI entries): `button`, `dialog`, `combobox`, `tabs`, `popover`, `alert-dialog`, `drawer`, `select`, `accordion`, `toast`, `toggle-group`, `navigation-menu`, `date-picker`, `slider`, `command`, `tooltip`, `checkbox`, `switch`, `radio`, `menu`, `carousel`, `field`, `input`, `textarea`, `collapsible`, `progress`, `separator`, `avatar`, `hover-card`, `pagination`, `meter`, `scroll-area`, `toolbar`, `number-input`, `otp-input`, `password-input`, `rating`, `segmented-control`, `menubar`, `autocomplete`, `date-input`, `time-input`, `file-input`, `listbox`, `resizable`, `color-picker`, `image-cropper`, `label`, `timeline`, `token-input`, `tree`, `trigger-menu`, and `waterfall`.
  - **12 zero-JS CSS/HTML foundations**: `alert`, `badge`, `breadcrumbs`, `button-group`, `card`, `empty-state`, `kbd`, `skeleton`, `spinner`, `steps`, `blockquote`, and `code-block`.
  - **14 interactive Light DOM widgets**: `copy-button`, `before-after`, `announcement-bar`, `show-more`, `pricing-toggle`, `data-table`, `lightbox`, `toc`, `countdown`, `counter`, `back-to-top`, `reading-progress`, `sidebar`, and `infinite-scroll`.
  - **6 Commerce Kit widgets**: `swatches`, `mini-cart`, `quick-view`, `product-gallery`, `sticky-atc`, and `filter-bar`.
  - **6 Workflow, Forms & Content UX widgets**: `stepper`, `marquee`, `code-tabs`, `floating-label`, `password-strength`, and `scroll-spy`.
  - **6 Action Controls & Micro-UI widgets**: `inline-edit`, `confirm-button`, `split-button`, `loading-button`, `new-items-pill`, and `reorder-list`.
  - **8 Motion, Feedback & Data Micro-Primitives**: `blur-up-image`, `hold-to-confirm`, `expanding-search`, `hide-on-scroll`, `spark-bars`, `segment-meter`, `live-activity`, and `icon-morph`.
  - **6 Layout, Navigation & Interactive Surfaces**: `snap-carousel`, `slider-detents`, `sticky-header`, `animated-pagination`, `scroll-shadow`, and `command-bar`.
- **Dual CSS modes** — Tailwind CSS v4 (`@layer ui-sdk; @import "tailwindcss"; @import "@ui-sdk/core/web.css";`) or zero-dependency standalone CSS (`dist/css/shadcn-web.min.css`).
- **8 official `[data-shadcn-style]` themes & RTL-first** — pure CSS logical properties throughout, zero `rtl.css`, verified with `axe-core` WCAG 2.0/2.1 AA in LTR, RTL, and Dark mode.
- **Agent-operable (WebMCP)** — built-in `@ui-sdk/web/agent` bridge (`snapshot`, `query`, `act`).
- **IDE metadata** — auto-generated `custom-elements.json` and VS Code `html-custom-data.json`.

## Quick Start

```bash
bun install
bun run build          # Builds public/r/*.json, custom-elements.json, html-custom-data.json, and dist/css/
bun run dev            # Starts the interactive Vite playground (all 111 UI components + WebMCP + 8 styles + LTR/RTL)
```

## Registry Installation (`shadcn` CLI)

Every item in `registry.json` compiles to a standard `shadcn` registry manifest under `public/r/<name>.json` (115 total: 111 UI components + `tokens`, `cn`, `variants`, `agent`):

```bash
npx shadcn@latest add https://<your-host>/r/tokens.json
npx shadcn@latest add https://<your-host>/r/button.json
npx shadcn@latest add https://<your-host>/r/dialog.json
```

## Scripts

| Command                             | Description                                                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `bun run dev`                       | Run the interactive Vite 8 playground                                                                       |
| `bun run build`                     | Build `public/r/*.json`, `custom-elements.json`, `html-custom-data.json`, and `dist/css/shadcn-web.min.css` |
| `bun run build:playground`          | Production Vite build of the playground                                                                     |
| `bun run typecheck`                 | Run `bun check --no-script`                                                                                 |
| `bun run lint`                      | Run `bun lint --no-script`                                                                                  |
| `bun run fmt` / `bun run fmt:check` | Format / verify formatting with `bun fmt`                                                                   |
| `bun test`                          | Run unit tests (`tests/`)                                                                                   |
| `bun run test:smoke`                | Clean-room zero-React Web Components build smoke test across all 115 `public/r/*.json` manifests            |
| `bun run test:e2e`                  | Run Playwright + `@axe-core/playwright` E2E & WCAG AA suite (35 tests across LTR, RTL, Light & Dark)        |

## Examples

- [`examples/html-cdn/`](./examples/html-cdn/) — Zero-build standalone HTML + `dist/css/shadcn-web.min.css`
- [`examples/wordpress-block/`](./examples/wordpress-block/) — Server-rendered PHP (`combobox-render.php`) with conditional JS loading
- [`examples/react-19/`](./examples/react-19/) — Native React 19 custom elements with zero wrapper components

## Docs

- [PRD.md](./PRD.md) — product scope, Lit-free decision, goals, non-goals, and milestones
- [STACK.md](./STACK.md) — architecture, dual CSS layers, 8 structural styles, and WordPress integration pattern
- [AGENTS.md](./AGENTS.md) — rules and workflows for AI coding agents
