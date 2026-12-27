# shadcn-lit

Open-source (MIT), zero-account `shadcn`-compatible Web Components registry built on **Lit**, **Vercel UI SDK (`@ui-sdk/web` + `@ui-sdk/core`)**, and **Tailwind CSS v4**.

- **Zero React runtime** — works in WordPress, HTMX, FastAPI/Rails/Laravel, plain HTML, and React 19 / Vue / Svelte.
- **Light DOM + Tailwind v4** — full shadcn CSS variable token compatibility (`--background`, `--primary`, `--ring`, etc.).
- **RTL-first** — logical CSS properties throughout, tested under `dir="rtl"`.
- **Agent-operable (WebMCP)** — built-in `@ui-sdk/web/agent` support (`snapshot`, `query`, `act`).

## Docs

- [PRD.md](./PRD.md) — product scope, goals, non-goals, and milestones
- [STACK.md](./STACK.md) — architecture, CSS layers, Light DOM pattern, and repo layout
- [AGENTS.md](./AGENTS.md) — rules and workflows for AI coding agents
