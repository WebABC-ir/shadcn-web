# AGENTS.md — `shadcn-web`

Instructions for AI coding agents working in this repository.

## 1. Required Reading Before Editing

1. Read `PRD.md` and `STACK.md` to respect project scope, non-goals, and the Lit-free architecture.
2. Before writing or modifying any `@ui-sdk/web` or `@ui-sdk/core` component:
   - Read `node_modules/@ui-sdk/web/docs/llms.txt` (once dependencies are installed).
   - When composing custom behaviors with `definePrimitive` / `createParts`, read `node_modules/@ui-sdk/web/docs/core.md` and `rendering.md`.
   - Follow the `ui-sdk` skill if installed (`npx skills@latest add vercel-labs/ui --skill ui-sdk`).

## 2. Hard Architectural Rules

- **Zero React and Zero Lit in `registry/`**: Never import `react`, `react-dom`, `@ui-sdk/react`, `lit`, or `jquery` inside `registry/`. React is only allowed inside `examples/react-19/` to demonstrate host consumption.
- **Native Light DOM Progressive Enhancement**: Components must enhance server-rendered `<ui-*>` HTML in place via `@ui-sdk/web/*`. Never introduce Shadow DOM or client-side template wrappers that overwrite server-rendered child DOM.
- **UI SDK for All Interactive Behavior**: Never hand-roll focus traps, Escape dismissal, roving tabindex, typeahead, or popup positioning. Back all interactive primitives with `@ui-sdk/web/*` or `@ui-sdk/core/*`.
- **Dual CSS & 8-Style Compatibility**:
  - In Tailwind v4 mode, preserve `@layer ui-sdk;` before `@import "tailwindcss";` and `@import "@ui-sdk/core/web.css";` after it.
  - Preserve compatibility with all 8 `[data-shadcn-style]` structural styles (`vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `sera`, `rhea`) and standalone zero-dep CSS builds.
- **RTL-First Styling**: Use CSS logical properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`, `margin-inline-*`, `padding-inline-*`) instead of physical `left`/`right` properties. Never add a separate `rtl.css`.
- **Anti-FOUC**: Always place the `hidden` attribute on initial overlay/backdrop elements (`ui-dialog-content`, `ui-dialog-backdrop`, `ui-combobox-content`, `ui-popover-content`, `ui-drawer-content`).
- **Accessible Names for WebMCP**: Every interactive element must expose a clear accessible name (visible text or `aria-label`) so `@ui-sdk/web/agent` (`snapshot`, `query`, `act`) can discover and operate it reliably.

## 3. Registry & Manifest Discipline

Whenever you add, rename, or change dependencies of a file in `registry/`:

1. Update `registry.json` with accurate `dependencies`, `registryDependencies`, and `files` paths.
2. Re-run the quality and build pipeline (`bun run build && bun run typecheck && bun run lint && bun run fmt:check && bun test`) so `public/r/*.json`, standalone CSS, types, lint, and tests stay green.
3. Use `cn` from `"cn"` and `createVariants()` from `registry/lib/variants.ts`—do not add `clsx`, `tailwind-merge`, `class-variance-authority`, or `typescript` back to `package.json`.

## 4. WordPress Integration Context

When integrating `shadcn-web` with WordPress themes or block plugins (such as `shadcn-wp-theme` and `shadcn-blocks`):

- Keep WordPress-specific integration strictly inside `examples/wordpress-block/`—never leak WordPress globals (`wp.*`) or PHP assumptions into `registry/`.
- Ensure `examples/wordpress-block/` demonstrates progressive enhancement (`render.php` + `hidden` overlays + conditional per-block module enqueueing + `0 KB` JS on static blocks).

## 5. Versioning & Naming Rules

- **10-patch minor cadence**: Increment `package.json` patch version by `0.0.1` on each commit using 10 patches per minor (`0.1.0`–`0.1.9`, `0.2.0`–`0.2.9`, `0.6.0`–`0.6.9`, etc.), rolling `0.x.9` over to `0.(x+1).0` and appending `(v0.x.y)` to the commit subject.
- **Banned milestone tokens**: Do NOT use `phase`, `wave`, `step`, or `batch` in filenames, test suites, exports, commit subjects, or PR titles.
- **Descriptive naming**: Name test files and `describe()` blocks after the module or invariant under test (for example, `tests/primitives-inventory.test.ts`, `tests/component-presets.test.ts`).
- Keep commits small, scoped, and conventional (`feat(ui): ...`, `fix(registry): ...`, `test(unit): ...`, `docs: ...`).
- Never commit `node_modules/`, `.env`, or build artifacts outside tracked registry outputs.
- Pin `@ui-sdk/web` and `@ui-sdk/core` to matching versions during UI SDK beta.

### Pre-Release Checklist (Patch or Minor)

1. Confirm `registry.json`, `public/r/*.json`, `custom-elements.json`, and `html-custom-data.json` are regenerated from source.
2. Confirm no `registry/ui/*.ts` file imports React or Lit, and no `registry/styles/components.css` rule uses physical `left`/`right` spacing tokens.
3. Pass `bun check --no-script`, `bun lint --no-script`, `bun fmt --no-script --check`, `bun test`, and `bun run test:e2e`.

<!-- bun-fleet:bun-optimization:start -->

## Bun 1.5 Runtime & Optimization Rules

- **Package Manager & Lockfile**: Use `bun install` and commit text `bun.lock` (never npm/pnpm/yarn or legacy binary `bun.lockb`).
- **Quality Gate**: Run `bun check --no-script`, `bun lint --no-script`, and `bun fmt --no-script --check` (or `bun run quality`) before committing.

### Detected Stack Guardrails

- Tailwind CSS v4: use `@tailwindcss/vite` + `@import "tailwindcss";` on Vite apps, avoid mixing Sass with v4, add `@source` for monorepo UI packages, and remove unused `postcss`/`autoprefixer`/`tailwind.config.*`.
- E2E Tests: run Playwright (`bunx playwright test`) and Cypress (`bunx cypress run`) on their dedicated runners, not `bun test`.

<!-- bun-fleet:bun-optimization:end -->

## Domain Categories, shadcn/ui + Base UI Parity & Consumer Sync (v0.9.0)

- **161 UI components (`166` registry items):** Full parity with **shadcn/ui** (including 2026 AI Elements: `attachment`, `bubble`, `marker`, `message`, `message-scroller`, `questionnaire`, `trace`, plus `aspect-ratio`, `chart`, `context-menu`, `direction`, `input-group`, `item`, `native-select`, `table`, `toggle`) and **Base UI** (`checkbox-group`, `fieldset`, `form`).
- **Flat CLI source + 7 domain barrels:** All 161 `registry/ui/<slug>.ts` modules remain flat for `shadcn` CLI compatibility, while `registry/categories/catalog.json` partitions them into 7 disjoint domains (`core`, `forms`, `ecommerce`, `interactive`, `navigation`, `data`, `media`) exposed via clean `package.json` subpath `exports` (`./core`, `./forms`, `./ecommerce`, `./interactive`, `./navigation`, `./data`, `./media`, `./motion`, `./categories`, `./ui/*`).
- **SSR-safe custom elements:** All 86 native `sc-*` modules and `shadcn-motion.ts` extend `BaseHTMLElement` from `registry/lib/element.ts` (registered as `element` in `registryDependencies`), so every category barrel imports cleanly in Node, Bun, Astro, and Workers (`141` custom-elements modules, `451` HTML tags).
- **Multi-repo WordPress sync:** Run `bun run build:registry && bun run sync:consumers` to rebuild `public/r/*.json` (`166` items) and sync ESM bundles, motion assets, CSS, and canonical category manifests into all 6 sibling WordPress repos.
