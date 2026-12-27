# Technical Stack & Architecture — `shadcn-web`

## 1. Core Dependencies

| Layer                                  | Technology                                                                                | Role                                                                                                                                                                                   |
| :------------------------------------- | :---------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web Components & Behaviors**         | `@ui-sdk/web` + `@ui-sdk/core`                                                            | Native Light DOM custom elements (`<ui-dialog>`, `<ui-combobox>`, `<ui-tabs>`, etc.), keyboard navigation, focus traps, Top Layer popups, ARIA, RTL (`isRTL`), and WebMCP agent bridge |
| **Styling (Mode A — Modern Apps)**     | `tailwindcss` v4 + `@layer ui-sdk` + `@ui-sdk/core/web.css`                               | Utility-first styling with shadcn CSS variables (`@theme inline`), logical RTL utilities, and 8 `[data-shadcn-style]` themes                                                           |
| **Styling (Mode B — Standalone / WP)** | Zero-dep CSS bundler (`scripts/build-css.mjs`)                                            | Minified `tokens.css` + 8 structural style sheets + per-component CSS for WordPress/PHP/HTML sites without Tailwind                                                                    |
| **Class Ergonomics**                   | `cn` (`^0.5.2`) + pure `createVariants()` helper                                          | Single shadcn `cn` package (replaces `clsx` + `tailwind-merge`, ~37x faster) + zero-dep `variants.ts` (replaces `class-variance-authority`)                                            |
| **Icons**                              | `lucide` / inline SVGs                                                                    | Framework-agnostic SVG icons (zero React dependency, zero icon-font requests)                                                                                                          |
| **Build, Lint, Check & Test**          | `bun` 1.5 (`bun check`, `bun lint`, `bun fmt`, `bun test`) + `vite` 8 + `tailwindcss` 4.3 | Zero `typescript`, `eslint`, or `prettier` packages required in `devDependencies`                                                                                                      |
| **Distribution**                       | `shadcn` CLI (`registry.json` -> `public/r/*.json`) + optional CDN loader                 | Copy-and-own component installation with zero account required                                                                                                                         |
| **Verification**                       | `playwright` + `@axe-core/playwright`                                                     | Cross-browser keyboard, RTL, Top Layer, and WCAG AA accessibility testing                                                                                                              |

**Intentionally Excluded:** `react`, `react-dom`, `@ui-sdk/react`, `lit`, and `jquery` are **not** part of the registry runtime.

## 2. Why Native `@ui-sdk/web` Light DOM (No Lit, No Shadow DOM)

1. **Progressive Enhancement of Server-Rendered HTML**: WordPress `render.php`, PHP, FastAPI/Jinja, Rails, Laravel, and HTMX emit semantic `<ui-*>` markup directly. `@ui-sdk/web` upgrades those elements in place without clobbering server-rendered child DOM (which Light DOM Lit wrappers cannot safely wrap without `<slot>` hacks).
2. **Zero Extra Framework Overhead**: No second component runtime on top of `@ui-sdk/web` + `@ui-sdk/core`. Static blocks/pages remain `0 KB` JS; interactive blocks enqueue only the exact `@ui-sdk/web/<component>` entry they use.
3. **Direct Tailwind v4 & Form Compatibility**: Light DOM lets global Tailwind v4 utilities, CSS variables, `[data-shadcn-style]` selectors, native `<form>` submission, and `<label for="...">` / `aria-labelledby` work with zero Shadow DOM shims.

## 3. Dual CSS & 8-Style Token Architecture

### Mode A: Tailwind CSS v4 Cascade Order

Always enforce this exact import order so Tailwind v4 utilities cleanly override UI SDK base rules:

```css
@layer ui-sdk;
@import "tailwindcss";
@import "@ui-sdk/core/web.css";
```

### Mode B: Standalone Zero-Dependency CSS (WordPress / Plain HTML)

For projects without Tailwind (including `shadcn-wp-theme` and `shadcn-blocks`), compile `tokens.css`, `styles/<style>.css`, and per-component stylesheets via a zero-dependency Node/Bun CSS bundler.

### 8 Official Shadcn Structural Styles (`[data-shadcn-style]`)

Carried forward from the Shadcn WP suite, switchable globally on `<html>` or overridden per component container:

- `vega` — Classic balanced shadcn/ui geometry (`0.5rem` radius, `2.5rem` controls)
- `nova` — Compact SaaS & workflow density (`0.425rem` radius, `2.125rem` controls)
- `maia` — Soft, spacious, pill-friendly consumer UI (`0.875rem` cards, pill buttons)
- `lyra` — Sharp, boxy developer/technical UI (`0px` corners, crisp borders, monospace labels)
- `mira` — Ultra-dense dashboard & data-heavy tool layout (`0.35rem` radius, `1.875rem` controls)
- `luma` — Breathable, rounded, softly elevated modern OS surfaces (`0.75rem` radius)
- `sera` — Editorial serif-forward aesthetic
- `rhea` — Warm, tactile surface styling with elevated contrast

### RTL & Anti-FOUC Rules

- **Pure CSS Logical Properties**: Use `margin-inline-*`, `padding-inline-*`, `inset-inline-*`, `border-inline-*`, `text-align: start/end` (or Tailwind `ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`). Zero `rtl.css`.
- **Anti-FOUC**: Every overlay backdrop and popup panel (`<ui-dialog-backdrop>`, `<ui-dialog-content>`, `<ui-combobox-content>`, `<ui-popover-content>`, `<ui-drawer-content>`) **must** include the HTML `hidden` attribute in initial markup so it stays hidden before custom elements upgrade.

## 4. WordPress Integration Pattern (`render.php`)

WordPress blocks in `shadcn-wp-theme` and `shadcn-blocks` consume `shadcn-web` with zero React:

1. `render.php` outputs semantic `<ui-*>` HTML with `hidden` on overlays and `[data-shadcn-style]` inherited or overridden on the wrapper.
2. Only blocks present on the page conditionally enqueue their `@ui-sdk/web/<component>` ESM module (`strategy: defer`, `in_footer: true`) and per-component CSS.
3. Custom tags (if a prefix like `sc-*` is desired) can be registered with `createParts(primitive, ...)` from `@ui-sdk/web` + `@ui-sdk/core/*`.

## 5. Repository Layout

```text
shadcn-web/
├── PRD.md
├── STACK.md
├── AGENTS.md
├── registry.json
├── custom-elements.json           # Generated Custom Elements Manifest (101 modules: 55 @ui-sdk/web + 46 native)
├── html-custom-data.json          # Generated VS Code HTML IntelliSense (406 tags)
├── index.html                     # Interactive Vite playground (all 111 UI components + keyboard map + WebMCP)
├── src/
│   ├── main.ts                    # Playground entry & interactive wiring
│   └── playground.css             # Tailwind v4 cascade + playground styles
├── registry/
│   ├── lib/
│   │   ├── cn.ts                  # cn utility wrapper ("cn" package)
│   │   ├── variants.ts            # Pure zero-dep createVariants() helper
│   │   └── agent.ts               # @ui-sdk/web/agent + WebMCP bridge
│   ├── styles/
│   │   ├── theme.css              # Tailwind v4 + @layer ui-sdk + @ui-sdk/core/web.css + tokens
│   │   ├── tokens.css             # Standalone zero-dep CSS tokens
│   │   ├── presets.css            # 8 official [data-shadcn-style] themes (vega..rhea)
│   │   └── components.css         # Standalone RTL-first component styles
│   └── ui/                        # 111 Lit-free, React-free UI components (53 @ui-sdk/web + 12 foundations + 46 native Light DOM)
├── public/r/                      # Built shadcn CLI registry JSON manifests (115 items)
├── scripts/
│   ├── build-registry.mjs         # Emits public/r/*.json + custom-elements.json + html-custom-data.json
│   └── build-css.mjs              # Zero-dep standalone CSS minifier (WP/HTML mode)
├── tests/                         # Bun unit tests (inventory, presets, styles, variants, IDE metadata)
├── e2e/                           # Playwright + @axe-core/playwright E2E & WCAG AA specs
└── examples/
    ├── html-cdn/                  # Zero-build plain HTML / HTMX / FastAPI example
    ├── wordpress-block/           # render.php progressive-enhancement example
    └── react-19/                  # React 19 native custom-element consumption
```

## 6. Editor & Agent Tooling

- **VS Code IntelliSense**: Ship `html-custom-data.json` (from `@ui-sdk/web/html-custom-data.json`) and `custom-elements.json`.
- **WebMCP / Agent Bridge**: `registry/lib/agent.ts` wraps `createAgent` and `agentTools` from `@ui-sdk/web/agent`.
- **Beta Pinning**: Pin matching versions of `@ui-sdk/web` and `@ui-sdk/core` in `package.json` while UI SDK is in `0.1-beta`.
