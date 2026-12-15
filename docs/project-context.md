<a name="contexto-de-monoschemes-ui"></a>

# MonoSchemes UI context

MonoSchemes is a design system. This repository contains its public React component library, typed with TypeScript and documented in Storybook 10.

<a name="superficies-y-autoridad"></a>

## Sources and authority

- **Figma** governs anatomy, composition, and visual decisions. Figma Variables are the canonical source for design tokens.
- **React** governs behavior, component APIs, and accessibility.
- **Storybook** documents and visually validates the React implementation. It lives in this repository.

The workflow follows the domain. For a visual change, first decide in Figma, then update the tokens and UI. For behavior and accessibility, implement the change in React, then validate and document it in Storybook. Each source's authority is limited to its domain.

<a name="repositorio"></a>

## Repository

- Package: `@monoschemes/ui`
- Stack: React, TypeScript, Vite, and Storybook 10.
- Components: `src/components/`
- UI tokens: `src/tokens/tokens.json` and `src/styles/tokens.css`
- Stories: `stories/` and alongside some components.
- Design file: [MonoSchemes in Figma](https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB)

Storybook is the package's interactive documentation. Product and design decisions follow the sources above.
