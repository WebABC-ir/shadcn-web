# shadcn-web

Open-source (MIT), zero-account `shadcn`-compatible Web Components registry built directly on **Vercel UI SDK (`@ui-sdk/web` + `@ui-sdk/core`)**, **Tailwind CSS v4**, and the **8 official shadcn structural styles** (`Vega`, `Nova`, `Maia`, `Lyra`, `Mira`, `Luma`, `Sera`, `Rhea`).

- **Zero React & Zero Lit runtime** — native Light DOM custom elements that progressively enhance server-rendered HTML (`render.php`, WordPress, HTMX, FastAPI/Rails/Laravel, plain HTML) and work natively in React 19, Vue, and Svelte.
- **Dual CSS modes** — works with Tailwind CSS v4 (`@ui-sdk/core/layer.css`) or zero-dependency standalone CSS tokens.
- **8 official `[data-shadcn-style]` themes & RTL-first** — pure CSS logical properties throughout, zero `rtl.css`.
- **Agent-operable (WebMCP)** — built-in `@ui-sdk/web/agent` support (`snapshot`, `query`, `act`).

## Docs

- [PRD.md](./PRD.md) — product scope, Lit-free decision, goals, non-goals, and milestones
- [STACK.md](./STACK.md) — architecture, dual CSS layers, 8 structural styles, and WordPress integration pattern
- [AGENTS.md](./AGENTS.md) — rules and workflows for AI coding agents
