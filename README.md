# shadcn-web

**Zero-React, zero-Lit `shadcn/ui` & Base UI Web Components registry.** 167 accessible Light DOM components built on **Vercel UI SDK (`@ui-sdk/web` + `@ui-sdk/core`)**, **Tailwind CSS v4**, and all **8 official shadcn structural styles** (`Vega`, `Nova`, `Maia`, `Lyra`, `Mira`, `Luma`, `Sera`, `Rhea`).

**[GitHub Repository](https://github.com/WebABC-ir/shadcn-web)** · **[Architecture (`STACK.md`)](./STACK.md)** · **[Product Scope (`PRD.md`)](./PRD.md)** · **[MIT License](./LICENSE)**

Drop straight into **plain HTML, WordPress, HTMX, Laravel, Rails, Django, FastAPI, Astro, React 19, Vue, or Svelte**—with progressive enhancement, pure CSS logical RTL, WCAG 2.1 AA verification, and built-in WebMCP agent control.

## Why shadcn-web?

| Capability                                 | `shadcn-web`                                      | React `shadcn/ui`        | Lit / Shadow DOM WC Ports                  |
| ------------------------------------------ | ------------------------------------------------- | ------------------------ | ------------------------------------------ |
| **Runtime**                                | Native Light DOM (`@ui-sdk/web` + `HTMLElement`)  | React 18/19              | Lit + Shadow DOM                           |
| **Works in SSR / PHP / HTMX / plain HTML** | Native progressive enhancement                    | Requires React hydration | Requires Shadow DOM / declarative wrappers |
| **Tailwind CSS v4 styling**                | Direct Light DOM utility styling + standalone CSS | Direct                   | Blocked by Shadow DOM boundaries           |
| **Official shadcn styles**                 | All 8 (`Vega` – `Rhea`) via `[data-shadcn-style]` | Manual init              | Custom tokens                              |
| **RTL support**                            | Pure CSS logical properties (zero `rtl.css`)      | Manual / partial         | Varies                                     |
| **AI agent control (WebMCP)**              | Built-in (`snapshot`, `query`, `act`)             | None                     | None                                       |
| **Registry install**                       | `npx shadcn@latest add` (`166` manifests)         | `npx shadcn@latest add`  | npm package only                           |

## Key Features

- **167 UI components (`166` registry manifests)**: 100% of `@ui-sdk/web` primitives (`53`) plus `108` zero-JS foundations, interactive Light DOM widgets, Commerce Kit, workflow/forms UX, action controls, motion micro-primitives, layout surfaces, Base UI forms, and 2026 AI Elements.
- **Dual CSS modes**: Use Tailwind CSS v4 (`@layer ui-sdk; @import "tailwindcss"; @import "@ui-sdk/core/web.css";`) or drop in the zero-dependency standalone stylesheet (`dist/css/shadcn-web.min.css`).
- **8 official `[data-shadcn-style]` themes**: Switch between `vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `sera`, and `rhea` at runtime via a single HTML attribute.
- **RTL-first & WCAG 2.0/2.1 AA**: Built exclusively with CSS logical properties (no physical `left`/`right` overrides) and verified across **35 Playwright + `axe-core` E2E tests** in LTR, RTL, Light, and Dark modes.
- **Agent-operable (WebMCP)**: Exposes `@ui-sdk/web/agent` (`snapshot`, `query`, `act`) so browser AI agents can inspect and drive every interactive primitive deterministically.
- **First-class IDE IntelliSense**: Ships auto-generated `custom-elements.json` (`141` modules) and VS Code `html-custom-data.json` (`451` custom element tags).

## Quick Start

### 1. Install via `shadcn` CLI

Every item in `registry.json` compiles to a standard `shadcn` registry manifest under `public/r/<name>.json` (`166` total: `167` UI components + `tokens`, `cn`, `variants`, `element`, `agent`):

```bash
npx shadcn@latest add https://webabc-ir.github.io/shadcn-web/r/tokens.json
npx shadcn@latest add https://webabc-ir.github.io/shadcn-web/r/button.json
npx shadcn@latest add https://webabc-ir.github.io/shadcn-web/r/dialog.json
```

### 2. Zero-Build HTML + Standalone CSS

```html
<html lang="en" dir="ltr" data-shadcn-style="vega">
  <head>
    <link rel="stylesheet" href="./dist/css/shadcn-web.min.css" />
  </head>
  <body>
    <ui-button variant="default">Save changes</ui-button>
    <sc-copy-button value="npx shadcn@latest add button"
      >Copy command</sc-copy-button
    >
  </body>
</html>
```

### 3. Run the Interactive Playground Locally

```bash
bun install
bun run build          # Builds public/r/*.json, custom-elements.json, html-custom-data.json, and dist/css/
bun run dev            # Interactive Vite 8 playground (167 components, 8 styles, LTR/RTL, Dark mode, WebMCP)
```

## Component Catalog (167 UI Components)

<details open>
<summary><strong>53 <code>@ui-sdk/web</code> Primitives</strong> (100% coverage)</summary>

`accordion`, `alert-dialog`, `autocomplete`, `avatar`, `button`, `carousel`, `checkbox`, `collapsible`, `color-picker`, `combobox`, `command`, `date-input`, `date-picker`, `dialog`, `drawer`, `field`, `file-input`, `hover-card`, `image-cropper`, `input`, `label`, `listbox`, `menu`, `menubar`, `meter`, `navigation-menu`, `number-input`, `otp-input`, `pagination`, `password-input`, `popover`, `progress`, `radio`, `rating`, `resizable`, `scroll-area`, `segmented-control`, `select`, `separator`, `slider`, `switch`, `tabs`, `textarea`, `time-input`, `timeline`, `toast`, `toggle-group`, `token-input`, `toolbar`, `tooltip`, `tree`, `trigger-menu`, `waterfall`

</details>

<details>
<summary><strong>12 Zero-JS CSS/HTML Foundations</strong> (+ zero-JS <code>nativeAccordionClasses</code>)</summary>

`alert`, `badge`, `blockquote`, `breadcrumbs`, `button-group`, `card`, `code-block`, `empty-state`, `kbd`, `skeleton`, `spinner`, `steps` — plus `nativeAccordionClasses` in `registry/ui/accordion.ts` for **0 KB JS** `<details name="...">` / `<summary>` multi-open and exclusive accordions.

</details>

<details>
<summary><strong>14 Interactive Light DOM Widgets</strong></summary>

`announcement-bar`, `back-to-top`, `before-after`, `copy-button`, `countdown`, `counter`, `data-table`, `infinite-scroll`, `lightbox`, `pricing-toggle`, `reading-progress`, `show-more`, `sidebar`, `toc`

</details>

<details>
<summary><strong>6 Commerce Kit Widgets</strong></summary>

`filter-bar`, `mini-cart`, `product-gallery`, `quick-view`, `sticky-atc`, `swatches`

</details>

<details>
<summary><strong>6 Workflow, Forms &amp; Content UX Widgets</strong></summary>

`code-tabs`, `floating-label`, `marquee`, `password-strength`, `scroll-spy`, `stepper`

</details>

<details>
<summary><strong>6 Action Controls &amp; Micro-UI Widgets</strong></summary>

`confirm-button`, `inline-edit`, `loading-button`, `new-items-pill`, `reorder-list`, `split-button`

</details>

<details>
<summary><strong>8 Motion, Feedback &amp; Data Micro-Primitives</strong></summary>

`blur-up-image`, `expanding-search`, `hide-on-scroll`, `hold-to-confirm`, `icon-morph`, `live-activity`, `segment-meter`, `spark-bars`

</details>

<details>
<summary><strong>6 Layout, Navigation &amp; Interactive Surfaces</strong></summary>

`animated-pagination`, `command-bar`, `scroll-shadow`, `slider-detents`, `snap-carousel`, `sticky-header`

</details>

<details>
<summary><strong>50 Extended, Base UI Parity &amp; 2026 AI Elements Primitives</strong></summary>

Core & Layout: `aspect-ratio`, `direction`, `item` · Base UI Forms: `checkbox-group`, `fieldset`, `form`, `input-group`, `native-select` · Interactive: `context-menu`, `toggle` · Data & 2026 AI Elements: `attachment`, `bubble`, `chart`, `marker`, `message`, `message-scroller`, `questionnaire`, `table`, `trace` · Plus 31 extended admin, editorial, and commerce primitives (`registry/categories/catalog.json`).

</details>

## Framework Examples

- [`examples/html-cdn/`](./examples/html-cdn/) — Zero-build standalone HTML + `dist/css/shadcn-web.min.css`
- [`examples/wordpress-block/`](./examples/wordpress-block/) — Server-rendered PHP (`combobox-render.php`) with conditional JS loading
- [`examples/react-19/`](./examples/react-19/) — Native React 19 custom elements with zero wrapper components

## Scripts

| Command                    | Description                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `bun run dev`              | Start the interactive Vite 8 playground                                                                     |
| `bun run build`            | Build `public/r/*.json`, `custom-elements.json`, `html-custom-data.json`, and `dist/css/shadcn-web.min.css` |
| `bun run build:playground` | Production Vite build of the playground                                                                     |
| `bun run quality`          | Run format check, lint, typecheck, and unit tests                                                           |
| `bun test`                 | Run Bun unit tests (`27` tests, `2,017`+ assertions)                                                        |
| `bun run test:smoke`       | Clean-room zero-React Web Components build smoke test across all `166` manifests                            |
| `bun run test:e2e`         | Run Playwright + `@axe-core/playwright` E2E & WCAG AA suite (`35` tests across LTR, RTL, Light & Dark)      |

## Documentation & License

- [PRD.md](./PRD.md) — product scope, zero-Lit architecture decision, goals, and milestones
- [STACK.md](./STACK.md) — dual CSS layers, 8 structural styles, and WordPress integration pattern
- [AGENTS.md](./AGENTS.md) — rules and verification workflows for AI coding agents

Released under the [MIT License](./LICENSE).

## Domain Categories, shadcn/ui + Base UI Parity & Consumer Sync (v0.10.0)

- **167 UI components (`166` registry items):** Full parity with **shadcn/ui** (including 2026 AI Elements: `attachment`, `bubble`, `marker`, `message`, `message-scroller`, `questionnaire`, `trace`, plus `aspect-ratio`, `chart`, `context-menu`, `direction`, `input-group`, `item`, `native-select`, `table`, `toggle`) and **Base UI** (`checkbox-group`, `fieldset`, `form`).
- **Flat CLI source + 7 domain barrels:** All 167 `registry/ui/<slug>.ts` modules remain flat for `shadcn` CLI compatibility, while `registry/categories/catalog.json` partitions them into 7 disjoint domains (`core`, `forms`, `ecommerce`, `interactive`, `navigation`, `data`, `media`) exposed via clean `package.json` subpath `exports` (`./core`, `./forms`, `./ecommerce`, `./interactive`, `./navigation`, `./data`, `./media`, `./motion`, `./categories`, `./ui/*`).
- **SSR-safe custom elements:** All 86 native `sc-*` modules and `shadcn-motion.ts` extend `BaseHTMLElement` from `registry/lib/element.ts` (registered as `element` in `registryDependencies`), so every category barrel imports cleanly in Node, Bun, Astro, and Workers (`141` custom-elements modules, `451` HTML tags).
- **Multi-repo WordPress sync:** Run `bun run build:registry && bun run sync:consumers` to rebuild `public/r/*.json` (`166` items) and sync ESM bundles, motion assets, CSS, and canonical category manifests into all 6 sibling WordPress repos.
