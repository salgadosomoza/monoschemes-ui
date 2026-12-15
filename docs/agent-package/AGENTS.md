# Using `@monoschemes/ui` in an application

These instructions are for agents building a consumer application with the installed package. They do not describe how to maintain the MonoSchemes repository.

## Start here

1. Read the consumer README and this guide.
2. Check the installed declarations in `node_modules/@monoschemes/ui/dist/index.d.ts` before choosing props. TypeScript declarations define the actual React API. `src/tokens/components.json` maps component names to Figma nodes and provides design guidance; it is not a replacement for the declarations.
3. Import the package stylesheet once from the application entry point:

   ```tsx
   import '@monoschemes/ui/style.css'
   ```

4. Load Inter and JetBrains Mono in the application. The package does not bundle fonts.
5. Build the screen with the closest exported components. Use application CSS for layout and semantic tokens for any necessary layout styling.
6. Before delivering, run `npx monoschemes check src` and fix every error. The check does not validate props or types; run your TypeScript build as well. Warnings point to principle breaks (one primary action per view, square corners, no nested inverse zones); fix them unless the brief asks otherwise.

For a new React + TypeScript prototype, start from the [Vite prototype template](../../templates/vite-prototype/README.md) instead of rebuilding the package setup:

```bash
npx tiged salgadosomoza/monoschemes-ui/templates/vite-prototype my-prototype
cd my-prototype
npm install
npm run dev
```

## Theme and color

- For a light/dark setting, use `useTheme()`: `resolvedTheme` is the theme on screen and `setTheme('light' | 'dark' | 'system')` writes `data-theme` on `<html>` and remembers the choice. Use `ThemeSwitcher` when the user should also be able to pick System; use `SegmentedControl` with `useTheme` for a two-option Light/Dark choice.
- To avoid a flash of the wrong theme, inline `themeScript` in the document head before the app loads. In Vite, add it with `transformIndexHtml` in `vite.config.ts` (see the README).
- Paint the page background yourself: `body { background: var(--color-bg-page); color: var(--color-text-primary); margin: 0; }`.
- Set `data-theme="light"` or `data-theme="dark"` on `<html>`.
- For a card layout, use `Grid minItemWidth` with a minimum card width. Use `Container` for responsive page margins and `GridItem span` for explicit column spans.
- Use `data-theme="inverse"` on a section that needs the opposite theme from its surrounding page. It adapts when the page theme changes. Inverse zones cannot be nested.
- Use `data-theme="dark"` for a section that must stay dark in both page themes, or `data-theme="light"` for a section that must stay light. Paint the section with `var(--color-bg-page)` inside its theme. Keep explicit theme zones as siblings and avoid danger actions inside them.
- Use the package's semantic color properties such as `--color-bg-page`, `--color-bg-surface`, `--color-text-primary`, `--color-text-secondary`, `--color-text-strong`, `--color-border-default`, `--color-border-strong`, and `--color-border-focused`. Use default borders for separators and decorative outlines, strong borders for controls, and focused borders for focus indicators. Check the installed stylesheet for the full list.
- Do not add component colors as hex, RGB, or copied local token definitions.

## Language

Wrap the app in `<MonoSchemesProvider locale="es">` to translate built-in component text (Cancel, close buttons, confirmation hints). Without it the built-in text stays in English.

## Layout

Use `Stack as="main"` for a vertically spaced main region or `Container as="main"` for a centered main region. Use `Stack` for elements one below the other, `Inline` for elements in a row, `Grid` for columns that align across rows, and `Container` for page width and margins. Set spacing with `gap` (`xs`, `sm`, `md`, `lg`, `xl`), never with raw values. Write CSS only for layouts these cannot express. `Stack` stretches its children to full width by default; wrap a control that should keep its own width, such as `SegmentedControl`, in `Inline`, or use `align="start"`. Keep forms and settings content within about 640 px; do not let fields span a wide screen.

## MonoSchemes geometry and layout

- Let content carry visual emphasis. Use spacing, typography, and one-pixel dividers to structure the page.
- Use square corners (`--radius-none`) for layout and controls. `--radius-full` is reserved for round Avatars, Radio controls, and the Slider thumb.
- Compose screens with the provided components. Use CSS for grid, flex, widths, responsive behavior, and page-level spacing; do not recreate a component's internal appearance.
- Avoid adding another component library. If a required pattern is missing, explain the gap before building a custom control.

## Component selection

- In `AppHeader` and other compact rows, use `Avatar size="sm"`; the default `lg` is for profile headers.
- Use `Button` for actions and `Link` for navigation. Write `<Link size="sm" href="/docs">Read the docs</Link>` for a compact link. Use `NavItem` or `SideNavItem` for navigation menus.
- Use `FormInput`, `FormPassword`, `FormSelect`, `FormCombobox`, `FormCheckbox`, `FormToggle`, `FormRadio`, `FormDate`, `FormTime`, `FormNumber`, `FormMultiSelect`, and `FormSearch` for their matching input roles. Use `FormCombobox` for searchable single-choice lists and `FormMultiSelect` when several values are allowed. Keep labels visible and pass the available `name`, `id`, `required`, and `autoComplete` props where appropriate.
- Use `checked` with `onChange` for controlled `FormCheckbox` and `FormToggle`, or `defaultChecked` for an uncontrolled starting value. `checked` takes precedence over `status`. Use `FormCheckbox status="indeterminate"` for a mixed state.
- Use `Tabs` for switching between associated panels. Use `SegmentedControl` for a small mutually exclusive choice such as a theme setting.
- Use `AppHeader` and `SideNav` for application navigation. Pass navigation and actions explicitly; do not add a second copy of built-in controls.
- Use `Stat` for a prominent metric, `Table` for structured rows and columns, `Pagination` for large result sets, and `EmptyState` when filtering produces no results.
- Use `CardImage` for photo-led listings; use `Card/Media` for compact people or voice choices. Use `FeatureCard` for a concise feature summary and `Card` for a general content container.
- Use `Gallery` for a listing or product photo collection. Provide meaningful `alt` text for every image; keep up to three photos in the page layout and let the Gallery viewer expose the full set.
- Use `Map` as a frame around a provider supplied map; do not add a map SDK to this UI package. Keep the address visible as text outside the map and preserve required provider attribution. Use `MapMarker` for accessible selectable locations.
- Use `Rating` for read-only scores and `RatingInput` for a one-to-five star response. Keep review counts optional and connect surrounding form help or error text with `aria-describedby`.
- Use `DescriptionList` for details about one record, not for values that need row-to-row comparison.
- Use `Footer variant="minimal"` for a compact legal footer.
- Use `AgentThread`, `Message`, `ToolCall`, `ApprovalRequest`, `AgentStatus`, `Suggestions`, and `Composer` to assemble an agent conversation UI. The consumer app supplies the model, tool execution, and voice provider; the package supplies UI and callbacks.
- Use `useToast` with `<Toast {...toastProps} />` to confirm a successful save. Show a failed save with `InlineNotification type="error"` near the form.
- Use `InlineNotification` for an inline message, `Banner` for a status notice, and `AnnouncementBar` for a site-wide announcement.
- For a display headline, use `Text` styles `display-1`, `display-2`, or `display-3`; `display` is a deprecated alias for `display-1`. Below 768 px, the styles scale to 112, 80, and 64 px respectively. The heading styles h1/h2 are 64/72 px and 56/64 px (size/line height).

The machine-readable component map is in `src/tokens/components.json`. Patterns are in `docs/agent-package/patterns.md`.

### Component finder

| Component | Use for |
|---|---|
| `Stat` | Key figures, KPIs, metrics, property facts such as area, bedrooms and bathrooms, and prices. |
| `Form/Field` | A form-field wrapper with a visible label, helper text and an error message, composed through the matching Form control props. |
| `DescriptionList` | Detail data for one record; use Table when the same values should be compared across rows. |
| `Card` | General content containers and grouped content; use a more specific card pattern when the content has a defined structure. |
| `Card/Image` | Image-led listings and content cards with a photo, status, title, metadata, key facts, price and action. |
| `Gallery` | A featured or grid photo collection with a full-screen viewer, keyboard navigation and thumbnails. |
| `Map` | A provider-independent map frame with semantic labeling, attribution and optional zoom callbacks. |
| `Rating` | A read-only zero-to-five score with half stars and an optional count; use compact in lists. |
| `Rating/Input` | An accessible one-to-five radio group for submitting a rating. |
| `Image` | Photos and other image content with a defined aspect ratio or a semantic placeholder. |
| `Tag` | Short status labels, categories and compact metadata; use TagGroup for a collection of tags with overflow. |
| `TagGroup` | A collection of related tags that can wrap or collapse into an overflow count. |
| `Avatar` | A person or account represented by a photo, initials or a system icon. |
| `EmptyState` | A page or region with no content, no search results, or a recoverable full-view failure. |
| `Notification/InlineNotification` | A concise status or error message placed alongside the content it describes. |
| `Breadcrumb` | A hierarchical navigation trail showing the current location within a site or application. |
| `Pagination` | Navigation between pages of a large result set or collection. |
| `Divider` | A subtle line separating adjacent groups or sections without introducing a container. |
| `Table` | Structured records with columns, sorting, selection or row actions, especially when values are compared across rows. |
| `Form/Input` | A labeled single-line text, email, telephone, URL or search field. |
| `Form/Select` | A labeled single-choice field for a short, fixed list of options. |
| `Form/Combobox` | A searchable single-choice field, including long or asynchronously loaded option lists. |
| `Button` | Actions that change state or submit work; use Link for navigation to another location. |
| `Kbd` | A keyboard key or shortcut shown as supporting interface guidance. |
| `AgentThread` | A dedicated conversation or non-modal side panel, composed with messages, tool calls, approvals and a Composer. |

## Composition examples

### Form with an accessible submit action

```tsx
import { Button, FormInput, FormPassword } from '@monoschemes/ui'
import '@monoschemes/ui/style.css'

<form onSubmit={handleSubmit}>
  <FormInput label="Email" inputType="email" name="email" autoComplete="email" required />
  <FormPassword label="Password" name="password" autoComplete="current-password" required />
  <Button type="submit" label="Sign in" />
</form>
```

### Content that contrasts with the page theme

```tsx
<section data-theme="inverse" aria-labelledby="hero-title">
  <Text as="h1" style="display-2">A clear headline</Text>
  <Button label="Get started" />
</section>
```

### Accessible tabs

```tsx
<Tabs value={tab} onChange={setTab} aria-label="Settings sections">
  <Tab value="general" label="General" />
  <Tab value="notifications" label="Notifications" />
  <TabPanel value="general">…</TabPanel>
  <TabPanel value="notifications">…</TabPanel>
</Tabs>
```

## Accessibility and interaction

- Use the component's native semantics and keyboard behavior; do not replace its button, link, menu, tab, or form semantics with generic `div` elements.
- Give icon-only actions an accessible label. Provide labels for fields and meaningful alt text for informative images.
- Keep error text associated with its field, use the provided error props, and do not communicate state using color alone.
- Preserve the built-in focus-visible treatment. Do not remove outlines or add nested interactive elements.
- For controlled components, update state from the documented callback. For uncontrolled components, use the documented `default*` props.

## Before finishing

1. Check the declarations for every component and prop used; do not guess component names or enum values.
2. Confirm the stylesheet is imported once and no local color or token system was introduced.
3. Check the screen under both `data-theme="light"` and `data-theme="dark"`, including any inverse zone.
4. Run the consumer project's typecheck and production build. Report any missing design-system pattern instead of silently inventing an API.

Use Tabler through the exported Icon for pictograms. Use the packaged Checkbox, Radio, Toggle, Stepper and form fields for their control shapes and focus rings.
