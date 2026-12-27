# Product Requirements Document (PRD) — `shadcn-web`

## 1. Vision & Positioning

`shadcn-web` is a **100% open-source (MIT), zero-account `shadcn`-compatible Web Components registry** built directly on **Vercel UI SDK (`@ui-sdk/web` + `@ui-sdk/core`)**, **Tailwind CSS v4**, and the **8 official shadcn structural styles** (`Vega`, `Nova`, `Maia`, `Lyra`, `Mira`, `Luma`, `Sera`, `Rhea`).

It delivers copy-and-own, accessible, RTL-first, agent-operable UI components with **zero React runtime** and **zero Lit/template-wrapper overhead**—designed to progressively enhance server-rendered HTML in **WordPress (`render.php`), Laravel, Rails, Django, FastAPI/HTMX, and plain HTML**, while also working natively inside React 19, Vue, and Svelte.

## 2. Problem Statement

- Official `shadcn/ui` targets React, and commercial Web Component registries require accounts, tokens, or paid plans.
- Server-rendered platforms like WordPress (`shadcn-wp-theme` + `shadcn-blocks`) currently maintain dozens of hand-rolled vanilla JS interaction files (`combobox.js`, `tabs.js`, `popover.js`, `drawer.js`, `date-picker.js`, `command-search.js`, etc.) that duplicate keyboard navigation, focus trapping, Escape stacks, popover positioning, and ARIA logic.
- Traditional Shadow DOM Web Component libraries break global Tailwind CSS v4 utility classes, native `<form>` submission, and cross-element ARIA—and Light DOM template wrappers (like Lit) clobber server-rendered inner HTML because Light DOM has no native `<slot>`.
- Public frontend UI in server-rendered apps lacks WebMCP / structured AI-agent operability.

## 3. Core Design Decision: No Lit (For Now)

`shadcn-web` **excludes Lit** by design:

- `@ui-sdk/web` already registers native **Light DOM** custom elements (`<ui-dialog>`, `<ui-combobox>`, `<ui-tabs>`, etc.) directly via `customElements.define`.
- Server-rendered HTML (such as WordPress `render.php`, Blade, Jinja, ERB, or HTMX partials) upgrades progressively in place without child DOM clobbering and without an extra runtime.
- Lit (or `lit-html`) may be evaluated later **only** as an optional companion package for complex client-rendered data widgets (e.g., virtualized data grids or client-side builders).

## 4. Goals

1. **Copy-and-Own via Standard `shadcn` CLI**: Install components via `npx shadcn@latest add <registry-url>/<component>.json` with zero account, zero login, and zero lock-in.
2. **Zero React & Zero Lit Runtime**: Static markup ships `0 KB` of JS; interactive components load only their `@ui-sdk/web/*` entry on demand.
3. **8 Official Shadcn Structural Styles (`[data-shadcn-style]`)**: First-class support for `Vega`, `Nova`, `Maia`, `Lyra`, `Mira`, `Luma`, `Sera`, and `Rhea`—globally or per-component—using pure CSS Logical Properties (zero `rtl.css`).
4. **Dual Styling Modes**:
   - **Tailwind CSS v4** (`@layer ui-sdk; @import "tailwindcss"; @import "@ui-sdk/core/web.css";`) for modern web apps.
   - **Zero-dependency standalone CSS** (`tokens.css` + per-component stylesheets) for WordPress/PHP/HTML sites without a Tailwind build step.
5. **RTL-First**: Logical CSS properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`, `margin-inline-*`, `padding-inline-*`) throughout, verified under `dir="rtl"`.
6. **Agent-Operable Frontend (WebMCP)**: Built-in `@ui-sdk/web/agent` (`snapshot`, `query`, `act`) so browser agents and in-app assistants can read and drive components deterministically.
7. **Shared Engine for WordPress**: Directly replaces hand-rolled interactive JS modules across `shadcn-wp-theme` and `shadcn-blocks` while preserving WordPress's `0 KB` static-page budget and conditional per-block asset loading.

## 5. Non-Goals

- **Not a full-stack app meta-framework**: No custom router, SSR server framework, or state-management runtime competing with Next.js, SvelteKit, or Astro.
- **Not Shadow DOM by default**: Light DOM is mandatory so Tailwind v4, shadcn tokens, native `<form>`, and server-rendered PHP/HTML markup work seamlessly.
- **Not WordPress-coupled**: WordPress integration lives strictly in `examples/wordpress-block/` and docs; the core registry stays 100% platform-agnostic.

## 6. Target Users

1. **WordPress & Server-Rendered Teams** (PHP, FastAPI/HTMX, Laravel, Rails, Django, Go) wanting accessible shadcn UI with zero React runtime.
2. **Design System & Microfrontend Teams** sharing one component set across React 19, Vue, Svelte, and plain HTML.
3. **AI-Agent-First Builders** shipping WebMCP-ready interfaces backed by `@ui-sdk/web`.

## 7. Scope & Delivery Status

Priorities are aligned directly with the interactive primitives previously hand-rolled in `shadcn-blocks/assets/js/`:

### Foundation & Core Vertical Slice (Shipped)

- Core files: `theme.css` (Tailwind v4 cascade + shadcn tokens), `presets.css` (8 `[data-shadcn-style]` structural variations), `cn.ts`, `variants.ts`, `agent.ts` (WebMCP bridge), and zero-dep standalone CSS build script (`scripts/build-css.mjs`).
- Components:
  1. `Button` (`@ui-sdk/web/button`)
  2. `Dialog` (`@ui-sdk/web/dialog`)
  3. `Combobox` (`@ui-sdk/web/combobox`)
  4. `Tabs` (`@ui-sdk/web/tabs`)
  5. `Popover` (`@ui-sdk/web/popover`)
- Registry build outputting `public/r/*.json` (`shadcn` CLI format), `custom-elements.json`, and VS Code `html-custom-data.json`.
- Working examples: `examples/html-cdn/`, `examples/wordpress-block/`, `examples/react-19/`.

### Core Interactive Suite — 10 Primitives (Shipped)

- `AlertDialog`, `Drawer`, `Select`, `Accordion`, `Toast`, `ToggleGroup`, `NavigationMenu`, `DatePicker` / `Calendar`, `Slider` (`range-slider`), and `Command` (`command-search`).

### Form Controls, Menus, Tooltips & Carousel — 6 Primitives (Shipped)

- `Tooltip`, `Checkbox`, `Switch`, `Radio` (`ui-radio-group` / `ui-radio`), `Menu` (`ui-menu`), and `Carousel` (`ui-carousel`).

### Fields, Text Inputs, Disclosure & Feedback — 6 Primitives (Shipped)

- `Field` (`ui-field`, `ui-field-set`, `ui-field-label`, `ui-field-description`, `ui-field-error`), `Input` (`ui-input`, `ui-input-group`, `ui-input-clear`), `Textarea` (`ui-textarea` with `auto-resize`), `Collapsible` (`ui-collapsible`), `Progress` (`ui-progress`), and `Separator` (`ui-separator`).

### Data Display, Preview & Navigation Utilities — 6 Primitives (Shipped)

- `Avatar` (`ui-avatar`), `HoverCard` (`ui-hover-card`), `Pagination` (`ui-pagination`), `Meter` (`ui-meter`), `ScrollArea` (`ui-scroll-area`), and `Toolbar` (`ui-toolbar`).

### Specialized Inputs, Rating, Segmented Control & Menubar — 6 Primitives (Shipped)

- `NumberInput` (`ui-number-input`), `OTPInput` (`ui-otp-input`), `PasswordInput` (`ui-password-input`), `Rating` (`ui-rating`), `SegmentedControl` (`ui-segmented-control`), and `Menubar` (`ui-menubar`).

### Pickers, File Input, Listbox & Resizable — 6 Primitives (Shipped)

- `Autocomplete` (`ui-autocomplete`), `DateInput` (`ui-date-input`), `TimeInput` (`ui-time-input`), `FileInput` (`ui-file-input`), `Listbox` (`ui-listbox`), and `Resizable` (`ui-resizable`).

### Color, Media, Label, Timeline, Tokens, Tree, Trigger Menu & Waterfall — 8 Primitives (Shipped)

- `ColorPicker` (`ui-color-picker`), `ImageCropper` (`ui-image-cropper`), `Label` (`ui-label`), `Timeline` (`ui-timeline`), `TokenInput` (`ui-token-input`), `Tree` (`ui-tree`), `TriggerMenu` (`ui-trigger-menu`), and `Waterfall` (`ui-waterfall`), completing 100% coverage of all **53 `@ui-sdk/web` primitives**.

### Zero-JS CSS/HTML Foundations — 12 Components (Shipped)

- `Alert`, `Badge`, `Breadcrumbs`, `ButtonGroup`, `Card`, `EmptyState`, `Kbd`, `Skeleton`, `Spinner`, `Steps`, `Blockquote`, and `CodeBlock` (`0 KB` runtime JS, pure logical CSS).

### Interactive Light DOM Widgets — 14 Components (Shipped)

- `CopyButton` (`<sc-copy-button>`), `BeforeAfter` (`<sc-before-after>`), `AnnouncementBar` (`<sc-announcement-bar>`), `ShowMore` (`<sc-show-more>`), `PricingToggle` (`<sc-pricing-toggle>`), `DataTable` (`<sc-data-table>`), `Lightbox` (`<sc-lightbox>`), `TOC` (`<sc-toc>`), `Countdown` (`<sc-countdown>`), `Counter` (`<sc-counter>`), `BackToTop` (`<sc-back-to-top>`), `ReadingProgress` (`<sc-reading-progress>`), `Sidebar` (`<sc-sidebar>`), and `InfiniteScroll` (`<sc-infinite-scroll>`).

### Commerce Kit — 6 Components (Shipped)

- `Swatches` (`<sc-swatches>`), `MiniCart` (`<sc-mini-cart>`), `QuickView` (`<sc-quick-view>`), `ProductGallery` (`<sc-product-gallery>`), `StickyATC` (`<sc-sticky-atc>`), and `FilterBar` (`<sc-filter-bar>`).

### Workflow, Forms & Content UX — 6 Components (Shipped)

- `Stepper` (`<sc-stepper>`), `Marquee` (`<sc-marquee>`), `CodeTabs` (`<sc-code-tabs>`), `FloatingLabel` (`<sc-floating-label>`), `PasswordStrength` (`<sc-password-strength>`), and `ScrollSpy` (`<sc-scroll-spy>`).

### Action Controls & Micro-UI — 6 Components (Shipped)

- `InlineEdit` (`<sc-inline-edit>`), `ConfirmButton` (`<sc-confirm-button>`), `SplitButton` (`<sc-split-button>`), `LoadingButton` (`<sc-loading-button>`), `NewItemsPill` (`<sc-new-items-pill>`), and `ReorderList` (`<sc-reorder-list>`).

### Motion, Feedback & Data Micro-Primitives — 8 Components (Shipped)

- `BlurUpImage` (`<sc-blur-up-image>`), `HoldToConfirm` (`<sc-hold-to-confirm>`), `ExpandingSearch` (`<sc-expanding-search>`), `HideOnScroll` (`<sc-hide-on-scroll>`), `SparkBars` (`<sc-spark-bars>`), `SegmentMeter` (`<sc-segment-meter>`), `LiveActivity` (`<sc-live-activity>`), and `IconMorph` (`<sc-icon-morph>`).

### Layout, Navigation & Interactive Surfaces — 6 Components (Shipped)

- `SnapCarousel` (`<sc-snap-carousel>`), `SliderDetents` (`<sc-slider-detents>`), `StickyHeader` (`<sc-sticky-header>`), `AnimatedPagination` (`<sc-animated-pagination>`), `ScrollShadow` (`<sc-scroll-shadow>`), and `CommandBar` (`<sc-command-bar>`), bringing the registry to **111 UI components** (**115 total manifests** including `tokens`, `cn`, `variants`, and `agent`).

### Docs Playground, Automated Verification & Public Release

- [x] Interactive Vite playground (`index.html` + `src/main.ts`) with live **LTR / RTL toggle**, **8-style switcher (`Vega`–`Rhea`)**, dark mode toggle, **keyboard navigation map**, all 111 UI components, and WebMCP agent inspector.
- [x] Automated Playwright + `@axe-core/playwright` keyboard and WCAG 2.0/2.1 AA checks in both `dir="ltr"` and `dir="rtl"` (Light & Dark, 35 tests passing), plus Bun unit tests covering all 111 components, presets, RTL logical CSS, and IDE metadata.
- [x] Clean-room zero-React Web Components smoke test (`bun run test:smoke`) materializing all 115 `public/r/*.json` manifests into a blank Vite + Tailwind v4 project with zero manual fixes.
- [x] GitHub repository configured at `https://github.com/WebABC-ir/shadcn-web` with GitHub Actions CI (`ci.yml`) and GitHub Pages (`pages.yml`) deployment.

## 8. Success Criteria

- `npx shadcn@latest add` installs cleanly into a blank Vite + Tailwind v4 project with zero manual fixes.
- Static HTML and WordPress pages without interactive components ship `0 KB` of JS; interactive pages load only the modules used on that page.
- All 111 UI components work identically across all 8 `[data-shadcn-style]` styles and pass Playwright keyboard + `axe-core` WCAG AA checks in both `dir="ltr"` and `dir="rtl"`.
- Every interactive primitive is discoverable and operable via `@ui-sdk/web/agent` (`snapshot`, `query`, `act`).
