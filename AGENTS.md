# AGENTS.md — `shadcn-lit`

Instructions for AI coding agents working in this repository.

## 1. Required Reading Before Editing

1. Read `PRD.md` and `STACK.md` to respect project scope and non-goals.
2. Before writing or modifying any `@ui-sdk/web` or `@ui-sdk/core` component:
   - Read `node_modules/@ui-sdk/web/docs/llms.txt` (once dependencies are installed).
   - When composing custom behaviors, inspect `node_modules/@ui-sdk/web/docs/core.md` and `rendering.md`.
   - Follow the `ui-sdk` skill if installed (`npx skills@latest add vercel-labs/ui --skill ui-sdk`).

## 2. Hard Architectural Rules

- **Zero React in Registry Components**: Never import `react`, `react-dom`, or `@ui-sdk/react` inside `registry/`. React is only allowed inside `examples/react-19/` to demonstrate host consumption.
- **Light DOM Only**: All Lit components in `registry/ui/` must extend `LightElement` (`createRenderRoot() { return this; }`). Do not introduce Shadow DOM unless an explicitly scoped opt-in task requests it.
- **UI SDK for All Interactive Behavior**: Never hand-roll focus traps, Escape dismissal, roving tabindex, typeahead, or popup positioning. Always back interactive primitives with `@ui-sdk/web/*` or `@ui-sdk/core/*`.
- **Tailwind CSS v4 Cascade Order**: Keep `@import "@ui-sdk/core/layer.css";` before `@import "tailwindcss";` and `@import "@ui-sdk/core/web.css" layer(components);` after it.
- **RTL-First Styling**: Use CSS logical Tailwind utilities (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`, `rtl:...`) instead of physical `left`/`right` utilities.
- **Anti-FOUC**: Always place the `hidden` attribute on initial overlay/backdrop elements (`ui-dialog-content`, `ui-dialog-backdrop`, `ui-combobox-content`, etc.).
- **Accessible Names for WebMCP**: Every interactive element must expose a clear accessible name (visible text or `aria-label`) so `@ui-sdk/web/agent` (`snapshot`, `query`, `act`) can discover and operate it reliably.

## 3. Registry & Manifest Discipline

Whenever you add, rename, or change dependencies of a file in `registry/`:
1. Update `registry.json` with accurate `dependencies`, `registryDependencies`, and `files` paths.
2. Re-run the registry build script (`bun run build:registry`) so `public/r/*.json`, `custom-elements.json`, and `html-custom-data.json` stay in sync.
3. Verify each component works in both `dir="ltr"` and `dir="rtl"` and passes keyboard + `axe-core` accessibility checks.

## 4. WordPress Integration Context

This repository lives inside a local WordPress Studio workspace (`/Users/alib/Studio/dev`) so `examples/wordpress-block/` can be tested directly against WordPress without React:
- Keep WordPress integration strictly inside `examples/wordpress-block/`—never leak WordPress-specific globals (`wp.*`) into `registry/`.
- Ensure WordPress block markup renders valid semantic HTML before JS loads (progressive enhancement + `hidden` on overlays).

## 5. Git & Hygiene

- Keep commits small, scoped, and conventional (`feat(ui): ...`, `fix(registry): ...`, `docs: ...`).
- Never commit `node_modules/`, `.env`, or build artifacts outside `public/r/` (if tracked).
- Pin `@ui-sdk/web` and `@ui-sdk/core` to matching versions when upgrading during UI SDK beta.
