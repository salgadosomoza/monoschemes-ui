# Changelog

## 0.11.0 — 2026-12-15

### Added

- Link accepts short sizes and JSX children.
- FormCheckbox and FormToggle accept controlled and default boolean checked states.
- Text forwards HTML attributes. Stack, Inline, and Container support semantic layout tags.

### Changed

- The CLI checks primary actions within each view, including overlay views, and reports the names and lines of both conflicting buttons.
- Consumer examples use the new APIs and explain the layout and form defaults.

### Deprecated

- Link sizes `small`, `medium`, and `large`. Use `sm`, `md`, and `lg`.
- FormToggle `status` and the binary FormCheckbox `status` values. Use `checked`. Keep using `status="indeterminate"` for mixed checkboxes.

## 0.10.2 — 2026-12-15

- Make narrow tab lists scroll horizontally and keep keyboard focus visible.
- Document the compact app header, shared Settings width, save feedback, and account deletion success state.
- Clarify where to find installed agent guidance and when to run the CLI check.
- Return only `isVisible` from `useToast().toastProps`, matching the documented Toast prop.

## 0.10.1 — 2026-12-15

### Fixed

- Published TypeScript declarations resolve with NodeNext and Bundler module resolution.

### Docs

- Documented theme initialization, localization, compact settings layouts, and icon-only toggles.
- Expanded the Settings pattern with profile, notifications, appearance, and account deletion.

## 0.10.0 — 2026-12-09

- Added the App page, Marketing page and Docs page patterns.
- Renamed recipes to patterns: `docs/agent-package/recipes.md` is now `patterns.md` and the `recipes` key in `components.json` is now `patterns`.
- Added `Badge`; `Tabs` and `NavItem` accept a `badge`.
- `FormDate` supports `type="date-range"`.
- Added `PageHeader`: breadcrumb, title, optional subtitle, and a row for meta and actions.
- Added basic monochrome `BarChart` and `LineChart`.
- Added `Stack` and `Inline` layout components with token-based `gap`.
- Added `ConfirmDialog` for destructive actions.
- `Grid` `gap` accepts the same tokens; free CSS values are deprecated.
- Added `List` and `ListItem`.
- Added `Popover`.
- Stack, Inline, List and ListItem link to their own components in the Figma kit.
- PageHeader: the title uses the h4 size below 768 px, matching Page header/Mobile in Figma.

## 0.9.1 — 2026-12-03

- Render the Stat value as text instead of a heading, so dashboards keep a clean heading outline.
- Let Table columns declare a fixed `width`; the first column without one grows from a 200 px minimum, so the next column peeks out on small screens.
- Use a square Avatar in the AppHeader, skip the empty Footer top row, hide step descriptions in the compact Stepper and use system colors for the unchecked Checkbox in forced-colors mode.
- Storybook: Patterns match Figma on mobile titles, the Login header, the Multi-step form fieldset and its mobile actions.

## 0.9.0 — 2026-11-29

- Draw Checkbox, Radio and Toggle with their own straight shapes instead of icons. Radio uses a square dot. Add hover, focus-visible, error and disabled states, an `error` prop with `aria-invalid`, and forced-colors support.
- Rename the Checkbox status `indeterminated` to `indeterminate`. The old value still works for this minor version and logs a deprecation warning.
- Complete the Spanish label pack: selection controls, Table, Combobox, actions, Agents conversations and their accessible names. Counters and pagination use `Intl` formatting for the active locale.
- Remove placeholder example content from the defaults of Tag, Chip, Nav, Accordion and AppHeader. Content passed by the app is unchanged.
- Storybook: ten Patterns recipes with desktop and mobile views, a global locale switcher, sitemap, robots.txt and Search Console verification.

## 0.8.0 — 2026-11-29

- Add semantic Text tones, compact Logo and Stat sizes, a responsive AppHeader and a compact mobile Stepper.
- Add links to FeatureCard, a Map location example and a development notice for missing map content.
- Let form fields fill the available width, preserve the original compact Rating score, and format ratings with the selected locale.
- Add MonoSchemesProvider with English and Spanish labels for supported components and ThemeSwitcher with first-paint theme support.
- Use responsive Footer padding and wrap the legal and metadata row.

## 0.7.0 — 2026-11-28

- Add Container, responsive Grid and GridItem. The default grid uses 4, 8, and 12 columns; the old Grid type presets are deprecated.
- Add a cookie banner and dialog or inline preferences with consumer-owned consent callbacks.
- Add Prose for semantic HTML and Markdown.
- Document adaptive contrast and fixed themes, and add the Experience entry recipe for single and grouped roles.

## 0.6.0 — 2026-11-28

- Add `Image.ratio` and the `ImageRatio` type. The deprecated `type` prop still works, and `ratio` takes precedence.
- Set h1 to 64/72 px and h2 to 56/64 px. Display styles 1–3 scale to 112, 80, and 64 px below 768 px.
- Center the Button loading spinner across sizes and icon-only variants.
- Add Storybook documentation for the Agents components.

## 0.5.1 — 2026-11-26

- Fix the half-star rendering and keep RatingInput stable as its labels change.
- Add a Start here page, MonoSchemes branding, and sharing metadata to the public Storybook.
- Add Docs for Principles, Inverse zone, Motion, and Listing card, with improved dark-theme contrast and monochrome related links.

## 0.5.0 — 2026-11-25

- Make Gallery fill its container, with a 376 px side column in Featured and equal-width Grid columns.
- Add an optional location block to the Detail recipe and expand Map usage guidance.
- Support native downloads in Link through the `download` attribute.
- Soften decorative borders in Light, Dark, and inverse zones while retaining strong control borders and visible focus.
- Align text line heights to a 4 px grid.

## 0.4.0 — 2026-11-23

- Add agent conversation primitives: AgentMark, AgentStatus, Message, MessageActions, ToolCall, ApprovalRequest, Suggestions, Composer, and AgentThread.
- Add eight Tabler 3.52 icons for voice, tools, message actions, and stopping generation.
- Add keyboard, focus, disclosure, approval, and live status behavior with consumer-provided voice callbacks.
- Add agent conversation recipes and update the agent package guidance.

## 0.3.0 — 2026-11-23

- Add FormCombobox, a searchable single-select field with async loading, accessible listbox navigation, and accent-insensitive matching.
- Add JetBrains Mono caption/body scales and apply mono/body 2 to Kbd and CodeBlock.
- Add CardImage and the listing-card recipe, plus discoverability guidance and six Tabler icons for property listings.
- Add Gallery and GalleryViewer with featured/grid/mobile layouts, keyboard-accessible fullscreen browsing, thumbnails, and agent guidance.
- Fix the page-number spacing token used by Pagination on narrow screens.
- Add provider-independent Map/MapMarker and read-only/interactive Rating components, plus the Tabler star-filled icon.

## 0.2.0 — 2026-11-22

- Add the CommandPalette, Drawer, redesigned Table, TagGroup, DescriptionList, Tooltip, and typed Toast patterns.
- Add the Vite prototype starter template for agent-assisted product work; it uses DescriptionList and the published 0.2.x package.
- Keep EmptyState title and description centered, with a regression test.
- Include component contracts, usage guidance, stories, and tests for the new patterns.

## 0.1.1

- Fix InlineNotification error treatment and align the published CSS and component guidance.
