<a name="comprobaciones-del-sistema-de-diseño"></a>

# Design system checks

`npm run check:design-system` validates the following local invariants without automatically comparing React and Figma.

- Semantic color aliases in `tokens.json` point to existing primitives.
- Design tokens used in CSS and TypeScript (`color`, `spacing`, `gap`, typography, motion, radii, and related measurements) are declared in `src/styles/tokens.css`.
- Entries in `components.json` have a valid structure, well-formed Figma nodes where provided, typed prop descriptors, and values for `variant`/`enum` props.

To verify names, values, props, and nodes against Figma, consult the visual source and resolve any differences explicitly. Run interaction tests, accessibility review, and visual Storybook checks separately. The Storybook accessibility addon remains available for that review.

CI runs this check alongside lint, TypeScript, tests, builds, `check:dist`, and the package smoke test on every pull request and push to `main`.
