<a name="principios-de-diseño"></a>

# Design principles

MonoSchemes is a design system that keeps its components maintainable, accessible, and consistent.

<a name="autoridad-por-dominio"></a>

## Authority by domain

- Figma decides appearance and visual tokens.
- React decides behavior, the API, and accessibility.
- Storybook documents and validates the React implementation.

Describe and resolve discrepancies explicitly. Respect each source's domain of authority when resolving conflicts.

<a name="geometría-monoschemes"></a>

## MonoSchemes geometry

Keep layouts understated and let the content stand out. Use spacing, 1 px dividers, typography, and tones to show structure. Keep corners square.

The --radius-full token is reserved for these uses:

- Avatar with shape="round" for people.
- FormRadio and its focus ring.
- The FormSlider thumb. Its focus ring follows the circular thumb.

All other components and focus rings use --radius-none.

## Token first

Use existing tokens before proposing new ones. Avoid hard-coded values for color, spacing, radius, or typography when an equivalent token exists. Define new tokens as Figma Variables, then reflect them in the UI token file.

<a name="composición-y-simplicidad"></a>

## Composition and simplicity

- Prefer small components that compose well over monolithic components.
- Follow existing patterns when they fit.
- Add flexibility or abstractions when there is a specific need.
- Keep APIs consistent while supporting each component's actual requirements.

<a name="accesibilidad"></a>

## Accessibility

Accessibility is a component requirement. Consider keyboard use, visible focus, semantics, accessible names, contrast, and screen reader support where applicable.
