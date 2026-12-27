# Technical Stack & Architecture — `shadcn-lit`

## 1. Core Dependencies

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Web Components** | `lit` (`LitElement`, `html`) | Thin reactive custom-element wrappers (~5 KB gz) rendered in Light DOM |
| **Headless Behaviors & A11y** | `@ui-sdk/web` + `@ui-sdk/core` | Keyboard navigation, focus trapping, Top Layer popups, roving tabindex, ARIA, RTL (`isRTL`), and WebMCP agent bridge |
| **Styling** | `tailwindcss` v4 + `@ui-sdk/core/layer.css` | Utility-first styling with shadcn CSS variables (`@theme inline`) and logical RTL utilities |
| **Class Ergonomics** | `class-variance-authority`, `clsx`, `tailwind-merge` | Variant definitions (`cva`) and conflict-free class merging (`cn`) |
| **Icons** | `lucide` | Framework-agnostic SVG icons (zero React dependency) |
| **Build & Dev** | `vite`, `bun` (package manager & script runner), `typescript` | Fast builds, registry compilation, and example apps |
| **Distribution** | `shadcn` CLI (`registry.json` -> `public/r/*.json`) | Copy-and-own component installation with zero account required |
| **Verification** | `playwright` + `@axe-core/playwright` | Cross-browser keyboard, RTL, Top Layer, and WCAG AA accessibility testing |

## 2. CSS Layer & Token Architecture

`@ui-sdk/web` components render in **Light DOM** and are unstyled by default. Always enforce this exact CSS cascade order so Tailwind v4 utilities override UI SDK base rules cleanly:

```css
@import "@ui-sdk/core/layer.css";
@import "tailwindcss";
@import "@ui-sdk/core/web.css" layer(components);
```

- Define semantic tokens on `:root` / `.dark` (`--background`, `--foreground`, `--primary`, `--primary-foreground`, `--muted`, `--muted-foreground`, `--destructive`, `--border`, `--ring`, `--radius`) and map them via `@theme inline`.
- Never hardcode physical directional classes (`pl-`, `pr-`, `ml-`, `mr-`, `left-`, `right-`, `text-left`). Always use logical equivalents (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`).

## 3. Light DOM Component Pattern

All Lit wrapper elements extend `LightElement`:

```ts
import { LitElement } from "lit";

export class LightElement extends LitElement {
  protected override createRenderRoot() {
    return this;
  }
}
```

### Why Light DOM Is Mandatory Here
1. Global Tailwind CSS v4 utility classes and `@theme` tokens apply directly without constructable-stylesheet duplication.
2. Native `<form>` submission, `<label for="...">`, and `aria-labelledby` / `aria-describedby` work without `ElementInternals` shims.
3. Server-rendered HTML (WordPress PHP templates, FastAPI/Jinja, HTMX partials) hydrates progressively without Declarative Shadow DOM boilerplate.

### Anti-FOUC Rule
Any overlay content or backdrop (`<ui-dialog-content>`, `<ui-dialog-backdrop>`, `<ui-combobox-content>`, `<ui-popover-content>`) **must** carry the HTML `hidden` attribute in initial markup so it stays invisible before custom elements upgrade.

## 4. Two Composable Usage Modes

1. **Declarative HTML / Server-Rendered Mode** (WordPress, HTMX, Laravel, plain HTML):
   Import the component module (e.g. `import "./ui/dialog"`) to register `@ui-sdk/web/*` tags and style them directly with exported Tailwind class presets or utility classes.
2. **Data-Driven Lit Element Mode** (dynamic lists, forms, React 19 / Vue / Svelte interop):
   Use `<sc-*>` custom elements (e.g. `<sc-button>`, `<sc-combobox>`) that wrap `@ui-sdk/web/*` primitives with typed properties and `cva` variants.

## 5. Planned Repository Layout

```text
shadcn-lit/
├── PRD.md
├── STACK.md
├── AGENTS.md
├── registry.json
├── registry/
│   ├── lib/
│   │   ├── cn.ts
│   │   ├── light-element.ts
│   │   └── agent.ts
│   ├── styles/
│   │   └── theme.css
│   └── ui/
│       ├── button.ts
│       ├── dialog.ts
│       └── combobox.ts
├── public/r/
├── scripts/
│   └── build-registry.ts
├── examples/
│   ├── html-cdn/
│   ├── wordpress-block/
│   └── react-19/
└── apps/docs/
```

## 6. Editor & Agent Tooling

- **VS Code IntelliSense**: Ship `html-custom-data.json` (merging `@ui-sdk/web/html-custom-data.json` with `<sc-*>` tags) and `custom-elements.json` (Custom Elements Manifest).
- **WebMCP / Agent Bridge**: Provide `registry/lib/agent.ts` wrapping `createAgent` and `agentTools` from `@ui-sdk/web/agent` so every component's accessible name, state, and actions are machine-operable.
- **Upstream Beta Pinning**: Because `@ui-sdk/web` and `@ui-sdk/core` are currently in `0.1-beta`, pin exact compatible versions in `package.json` and isolate any beta API quirks inside `registry/ui/*.ts`.
