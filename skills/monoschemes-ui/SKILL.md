---
name: monoschemes-ui
description: Build application screens with the installed @monoschemes/ui React component library. Use for forms, navigation, dashboards, settings, tables, detail pages, galleries, maps, agent conversations, empty and loading states, and themed landing pages.
---

# Build with MonoSchemes UI

## Workflow

1. If node_modules is missing, run the project's install command first. Start with the pattern closest to the requested screen and the declarations of its components; read the rest only when needed. The installed package ships `node_modules/@monoschemes/ui/README.md`, `node_modules/@monoschemes/ui/docs/agent-package/AGENTS.md`, `node_modules/@monoschemes/ui/docs/agent-package/patterns.md` and `node_modules/@monoschemes/ui/llms.txt`. The patterns cover app page, marketing page, docs page, login, settings, dashboard with filters, landing page with a contrasting hero, detail page, multi-step form, view states, listing card, photo gallery, agent conversation, featured section, responsive card grid, experience entry, article content and cookie preferences. `node_modules/@monoschemes/ui/llms-full.txt` lists every component with its props and parts.
2. Inspect the installed package declarations at `node_modules/@monoschemes/ui/dist/index.d.ts`. Use the exact component names, prop names, and union values from these types.
3. Use `src/tokens/components.json` to find the matching design-system component and its Figma node. Use Storybook docs for rendered examples and interaction states.
4. Import `@monoschemes/ui/style.css` once. Load Inter and JetBrains Mono from the application; they are not included in the package.
5. Before building any part of the screen by hand (a gallery, a map, a rating, a stat, a card), look for it in the component finder of `llms.txt`. Build it yourself only when nothing fits, and say so in your final message.
6. Compose the requested screen from the closest existing components. Add application CSS only for page layout, responsive grids, widths, and spacing.
7. Use semantic tokens for layout styling. Do not add hex/RGB colors, local copies of design tokens, replacement controls, or another UI library.
8. Use `data-theme="light"`/`"dark"` on `<html>` and `data-theme="inverse"` on a region that needs the opposite theme. Never nest inverse regions or substitute a fixed dark zone for an inverse zone.
9. Preserve labels, native semantics, built-in keyboard behavior, and focus-visible styles.
10. Run `npx monoschemes check src` and fix every error and warning. Then validate types and the production build, and check both page themes and any inverse zone.

## Component selection reminders

- Theme setting: `useTheme` with `SegmentedControl`, or `ThemeSwitcher` to include System. Spanish or other built-in text: `MonoSchemesProvider locale`. Danger zone: `Card` + `Button variant="danger"` + `ConfirmDialog`.
- Inline `themeScript` in the document head before the app loads. See the Vite example in the README.
- Selection: use `checked` with `onChange` for `FormCheckbox` and `FormToggle`. Use `status="indeterminate"` on `FormCheckbox` for a mixed state.
- Layout: use `Container as="main"` or `Stack as="main"` for the main region. Use `Stack` for vertical spacing, `Inline` for rows, `Grid` for aligned columns, `Container` for page width. Set spacing with the `gap` tokens.
- Top of an app page: `PageHeader`. Rows of the same kind of thing: `List` and `ListItem`.
- Destructive confirmation: `ConfirmDialog`. Small anchored panel: `Popover`. Counts on tabs or nav items: `Badge`. Simple charts: `BarChart` and `LineChart`.

- Actions: `Button`. Navigation: `Link`, `NavItem`, or `SideNavItem`. Use `<Link size="sm" href="/docs">Read the docs</Link>` for compact links.
- Form controls: use the matching `Form*` component; `FormCombobox` searches a single-choice list, `FormMultiSelect` supports several choices, and `FormPassword` includes show/hide behavior.
- Mutually exclusive short choices: `SegmentedControl`. Content sections with associated panels: `Tabs` and `TabPanel`.
- Result sets: `FormSearch`/`FormMultiSelect` + `Table` + `Pagination`; use `EmptyState` when there are no results.
- Detail metadata: use `DescriptionList`; use `Table` for comparable values across records.
- Marketing content: `FeatureCard`, `Card`, `Stat`, and `Footer`.
- Do not invent an error variant for `InlineNotification`; use its documented API.

## Example: result filtering

```tsx
const visibleRows = rows.filter(matchesQueryAndFilters)

return visibleRows.length ? (
  <>
    <Table columns={columns} data={visibleRows} />
    <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
  </>
) : (
  <EmptyState title="No results" description="Change or clear the filters." />
)
```

If a requested pattern has no component, state the gap and suggest the closest available composition before implementing a custom control.
