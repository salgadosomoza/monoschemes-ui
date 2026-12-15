# @monoschemes/ui

React component library for the **MonoSchemes** design system, synced with Figma.

[Public Storybook](https://monoschemes.salgadosomoza.com/) · [LLM reference](https://monoschemes.salgadosomoza.com/llms.txt)

Figma kit on Community: [MonoSchemes · Monochrome UI Kit](https://www.figma.com/community/file/1706316593970846496/monoschemes-monochrome-ui-kit).

## Overview

`@monoschemes/ui` is the React implementation of the MonoSchemes design system. It provides reusable, typed components and design tokens kept in sync with the MonoSchemes Figma file.

## Getting Started

```bash
npm install @monoschemes/ui
```

## Usage

`@monoschemes/ui` requires React 18 or later. Import the stylesheet once in your application entry point:

```tsx
import { Button } from '@monoschemes/ui';
import '@monoschemes/ui/style.css';

export default function App() {
  return <Button label="Get started" />;
}
```

### Themes

Set the theme on the root `<html>` element. The default is Light; set `data-theme="dark"` to use the dark theme. Use `data-theme="inverse"` on a section to create a color-inverted zone relative to its surrounding theme:

```html
<html data-theme="dark">
  <body>
    <main>
      <section data-theme="inverse">This section uses the inverse theme.</section>
    </main>
  </body>
</html>
```

Supported values are `data-theme="light"`, `data-theme="dark"` and `data-theme="inverse"`. Inverse zones cannot be nested.

Use `useTheme` with `SegmentedControl` for a Light/Dark setting, or `ThemeSwitcher` to also offer System. To apply the saved theme before the first paint, inline `themeScript` in the document head. In Vite, add this to `vite.config.ts`:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { themeScript } from '@monoschemes/ui';

export default defineConfig({
  plugins: [react(), { name: 'monoschemes-theme', transformIndexHtml: () => [{ tag: 'script', children: themeScript, injectTo: 'head-prepend' }] }],
});
```

Set `MonoSchemesProvider locale="es"` around the app to render built-in component text in Spanish.

### Fonts

The design system uses **Inter** for interface text and **JetBrains Mono** for code and keyboard shortcuts. Kbd uses `mono/caption` (12/16) or `mono/body 2` (14/20); CodeBlock uses `mono/body 2` (14/20). `mono/body 1` is 16/24 for larger code examples. Fonts are not bundled with the package; load them in your app, for example from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
```

You can also install the corresponding `@fontsource/inter` and `@fontsource/jetbrains-mono` packages and import their CSS from your application.

## Development

```bash
# Run Storybook
npm run dev

# Build the library
npm run build

# Build Storybook static site
npm run build:storybook

# Lint
npm run lint
```

<a name="validar-el-sitio-estático"></a>

### Validate the static site

```bash
npm run build:storybook
npx wrangler deploy --config wrangler.toml --dry-run
```

The build copies `llms.txt` to the root of `storybook-static`.

### Storybook 10

This project uses **Storybook 10**.

- Import test utilities from `storybook/test`. The `@storybook/test` import is unsupported here.
- `@storybook/addon-docs` includes the doc blocks. There is no need to install `@storybook/blocks`.
- Avoid version 8 of `@storybook/blocks` and `@storybook/test`. They are incompatible with Storybook 10 and break dependency resolution (`ERESOLVE`).

## Troubleshooting

**`Cannot find module @rollup/rollup-<platform>` on startup** (for example, `@rollup/rollup-darwin-arm64`) is a [known npm bug](https://github.com/npm/cli/issues/4828) involving native optional dependencies. It often happens when `node_modules` was copied from another architecture. Do a clean install to fetch the native binary for your machine.

```bash
rm -rf node_modules package-lock.json
npm install
```

## Design Tokens

Figma Variables are the canonical source for design tokens. `src/tokens/tokens.json` is the versioned primitive and semantic representation consumed by this UI library, and `src/styles/tokens.css` exposes them as CSS custom properties. `src/tokens/components.json` contains the component contract. Until token sync is automated, update the JSON representation after changing variables in Figma.

## Project Structure

```
src/
  components/   # React components
  tokens/       # Versioned design token JSON exported from Figma Variables
  styles/       # Package tokens and the documented border-box sizing reset
stories/        # Storybook stories
dist/           # Build output (gitignored)
```

## Documentation

- [Project context](docs/project-context.md)
- [Design principles](docs/design-principles.md)
- [Component contract](docs/component-contract.md)
- [Figma rules](docs/figma-rules.md)
- [Review checklist](docs/review-checklist.md)
- [Contributing](CONTRIBUTING.md)

## Building with an agent

The npm package includes a consumer-focused [agent guide](docs/agent-package/AGENTS.md), a [component selection map](src/tokens/components.json), [application patterns](docs/agent-package/patterns.md), a [Claude Code skill](skills/monoschemes-ui/SKILL.md), and [`llms.txt`](llms.txt). The guide is separate from the repository's root `AGENTS.md`, which contains maintainer instructions.

Install the skill in Claude Code, Codex, Cursor or any agent that reads `SKILL.md`:

```bash
npx skills add salgadosomoza/monoschemes-ui
```

Then ask your agent for a screen and check the result with `npx monoschemes check src`.

For a new React + TypeScript prototype, copy the [Vite prototype starter](templates/vite-prototype/README.md):

```bash
npx tiged salgadosomoza/monoschemes-ui/templates/vite-prototype my-prototype
cd my-prototype
npm install
npm run dev
```
