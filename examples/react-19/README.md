# React 19 Example (`shadcn-web`)

React 19 natively supports Custom Elements—passing properties, attributes, and custom DOM events directly to `<ui-*>` elements without wrapper components.

## Setup

1. Install dependencies in your React 19 + Vite + Tailwind CSS v4 project:

```bash
bun add @ui-sdk/core @ui-sdk/web cn
```

2. Add the primitives you need via the `shadcn` CLI or import them directly from `registry/ui/*`:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/<org>/shadcn-web/main/public/r/tokens.json
npx shadcn@latest add https://raw.githubusercontent.com/<org>/shadcn-web/main/public/r/button.json
npx shadcn@latest add https://raw.githubusercontent.com/<org>/shadcn-web/main/public/r/dialog.json
npx shadcn@latest add https://raw.githubusercontent.com/<org>/shadcn-web/main/public/r/tabs.json
npx shadcn@latest add https://raw.githubusercontent.com/<org>/shadcn-web/main/public/r/combobox.json
npx shadcn@latest add https://raw.githubusercontent.com/<org>/shadcn-web/main/public/r/toast.json
```

3. Import `App.tsx` into your React 19 entry point. Because `@ui-sdk/web` uses **Light DOM**, all Tailwind CSS v4 utility classes and `[data-shadcn-style]` presets apply directly with zero Shadow DOM friction.
