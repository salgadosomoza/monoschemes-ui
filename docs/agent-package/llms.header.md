# MonoSchemes UI

> MonoSchemes monochrome React design system — semantic tokens, accessible components, and light, dark, and inverse themes.

## Start building

- [Public Storybook](https://monoschemes.salgadosomoza.com/): interactive component examples and API documentation.
- [Consumer README](https://github.com/salgadosomoza/monoschemes-ui/blob/main/README.md): installation, stylesheet, themes, and fonts.
- [Agent instructions](https://github.com/salgadosomoza/monoschemes-ui/blob/main/docs/agent-package/AGENTS.md): component selection, usage rules, accessibility, themes, and validation.
- [Application recipes](https://github.com/salgadosomoza/monoschemes-ui/blob/main/docs/agent-package/recipes.md): login, settings, dashboard with filters, landing page with a contrasting hero, detail page, multi-step form, view states, listing card, photo gallery, agent conversation, featured section, responsive card grid, experience entry, article content and cookie preferences.
- [Full component reference](https://monoschemes.salgadosomoza.com/llms-full.txt): every component with its use, props, parts and Storybook page.
- [Component-to-Figma map](https://github.com/salgadosomoza/monoschemes-ui/blob/main/src/tokens/components.json): component names, Figma node references, props, and agent guidance.
- [Figma Community kit](https://www.figma.com/community/file/1706316593970846496/monoschemes-monochrome-ui-kit): the published Figma file with the same components and tokens, plus visual documentation and examples.
- [TypeScript declarations](https://cdn.jsdelivr.net/npm/@monoschemes/ui@latest/dist/index.d.ts): authoritative React API and prop types.
- [Vite prototype starter](https://github.com/salgadosomoza/monoschemes-ui/blob/main/templates/vite-prototype/README.md): ready-to-run React + TypeScript app with fonts, theme switching, an inverse zone, and instructions for agents.

## Core rules

- Import `@monoschemes/ui/style.css` once.
- Use the provided React components and semantic CSS variables; do not invent tokens, colors, component names, or props.
- Use `AgentThread` with `Message`, `AgentStatus`, `ToolCall`, `ApprovalRequest`, `Suggestions`, and `Composer` to build an agent conversation surface. The consumer app provides model, tool and voice services; this package supplies UI only.
- For searchable single-choice fields use `FormCombobox`; use `FormMultiSelect` when several choices are allowed.
- Set the page theme on `<html>` with `data-theme="light"` or `data-theme="dark"`.
- Use `data-theme="inverse"` for a hero that contrasts with both page themes. Use `data-theme="dark"` for an always-dark section, or `data-theme="light"` for an always-light section. Give each zone `var(--color-bg-page)` and keep zones as siblings.
- Keep component styling in the library. Use consumer CSS for layout and responsive composition.
- Load Inter and JetBrains Mono in the consuming app; the package does not bundle these fonts.
- Kbd uses JetBrains Mono at 12/16 or 14/20; CodeBlock uses 14/20. Larger code examples can use the 16/24 mono/body 1 scale.
- Use `Map` with a named `MapMarker` for locations. Show the address below in `Text` and hide zoom controls unless the provider supplies callbacks.
- Use `ThemeSwitcher` in `AppHeader` actions, or `useTheme` for a custom control. Include `themeScript` in the document head to apply the choice before the first paint.
- Use `MonoSchemesProvider` `locale` for package-supplied labels, dates and numbers. The app translates its own copy. Component labels take priority over provider labels.
- Before building a part by hand, look for it in the component finder below and in the recipes. If nothing fits, say so and use the closest composition.
