# Product Requirements Document (PRD) — `shadcn-lit`

## 1. Vision & Positioning

`shadcn-lit` is a **100% open-source (MIT), zero-account `shadcn`-compatible Web Components registry** built on **Lit**, **Vercel UI SDK (`@ui-sdk/web` + `@ui-sdk/core`)**, and **Tailwind CSS v4**.

It brings copy-and-own, accessible, RTL-first, agent-operable UI components to projects that do not want a React runtime—especially **WordPress, Laravel, Rails, Django, FastAPI/HTMX, plain HTML, microfrontends, and embeddable SaaS widgets**—while still working natively inside React 19, Vue, and Svelte.

## 2. Problem Statement

- Official `shadcn/ui` targets React.
- Commercial registries offering `@ui-sdk/web` Web Components require accounts, tokens, or paid plans for full CLI/MCP workflows.
- Traditional Web Component libraries rely on Shadow DOM, which breaks global Tailwind CSS v4 utility classes, native `<form>` participation, and cross-element ARIA relationships.
- AI coding agents struggle when hand-rolling keyboard navigation, focus traps, roving tabindex, and popup positioning from scratch.

## 3. Goals

1. **Copy-and-Own via Standard `shadcn` CLI**: Anyone can install components with `npx shadcn@latest add <registry-url>/<component>.json` with zero account, zero login, and zero runtime lock-in.
2. **Zero-React Runtime**: Every component runs natively in the browser using Lit (`LightElement`), `@ui-sdk/web`, and `@ui-sdk/core`.
3. **Tailwind CSS v4 & shadcn Token Parity**: Uses standard shadcn CSS variables (`--background`, `--foreground`, `--primary`, `--muted`, `--destructive`, `--border`, `--ring`, `--radius`) and Tailwind v4 `@theme inline` so existing shadcn themes transfer directly.
4. **RTL-First**: All layouts and animations use CSS logical properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`) and work seamlessly under `dir="rtl"` (including Persian/Arabic).
5. **Agent-Operable by Default (WebMCP)**: Exposes `@ui-sdk/web/agent` (`snapshot`, `query`, `act`) so browser agents and in-app AI assistants can inspect and operate components deterministically.
6. **Multi-Environment Drop-In**: Works identically in WordPress blocks/themes, plain HTML/HTMX/FastAPI templates, Vite apps, and React 19.

## 4. Non-Goals

- **Not a full-stack app meta-framework**: No custom router, SSR server framework, or state-management runtime competing with Next.js, SvelteKit, or Astro.
- **Not a closed npm component library**: Components are distributed as editable source files in the user's repo, not opaque black-box bundles.
- **Not Shadow DOM by default**: Light DOM is the primary architecture so Tailwind v4, CSS variables, and native HTML forms work without hacks. (Shadow DOM may be offered later only as an opt-in embed target.)

## 5. Target Users

1. **Server-Rendered & WordPress Developers**: Teams building modern UI in WordPress blocks, PHP, Python/FastAPI, Ruby, or Go/HTMX who want shadcn aesthetics and accessibility without React.
2. **Design System & Microfrontend Teams**: Teams sharing one component set across React 19, Vue, Svelte, and legacy HTML pages.
3. **AI-Agent-First Builders**: Developers using coding agents (and WebMCP) who want deterministic, accessible primitives backed by `@ui-sdk/web`.

## 6. Scope & Milestones

### Phase 1 — Foundation & 3-Component Vertical Slice (MVP)
- Core utilities: `cn.ts`, `light-element.ts`, `agent.ts`, `theme.css`.
- Components:
  1. `Button` (`<sc-button>` wrapping `@ui-sdk/web/button`)
  2. `Dialog` (`@ui-sdk/web/dialog` + Tailwind v4 presets)
  3. `Combobox` (`<sc-combobox>` wrapping `@ui-sdk/web/combobox`)
- Build script generating `public/r/*.json` (`shadcn` registry format), `custom-elements.json`, and VS Code `html-custom-data.json`.
- Working examples: `examples/html-cdn/`, `examples/wordpress-block/`, `examples/react-19/`.

### Phase 2 — Core 12 Primitives
Add: `AlertDialog`, `Select`, `Tabs`, `Popover`, `DropdownMenu`, `Toast`, `Switch`, `Checkbox`, `Accordion`.

### Phase 3 — Docs, Testing & Release
- Interactive Vite docs site with live **LTR / RTL toggle**, dark mode toggle, keyboard map, and WebMCP agent demo.
- Automated Playwright + `@axe-core/playwright` accessibility & keyboard tests in both LTR and RTL modes.
- Public GitHub release, MIT license, and hosted registry JSON endpoints.

## 7. Success Criteria

- `npx shadcn@latest add` installs cleanly into a blank Vite + Tailwind v4 project with zero manual fixes.
- Zero React bytes in production bundles for HTML and WordPress examples.
- All Phase 1 & Phase 2 components pass Playwright keyboard navigation and `axe-core` WCAG AA checks in both `dir="ltr"` and `dir="rtl"`.
- Every interactive component is discoverable and operable via `@ui-sdk/web/agent` (`snapshot`, `query`, `act`).
