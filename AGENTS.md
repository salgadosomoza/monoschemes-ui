<a name="monoschemes-ui--instrucciones-del-repositorio"></a>

# MonoSchemes UI — Repository instructions

`@monoschemes/ui` is the React and TypeScript implementation of the MonoSchemes design system.
It is maintained alongside the Figma design file and documented in Storybook.

Write code, docs, issues, pull requests, commit messages and the CHANGELOG in English. User-facing Spanish appears only in localization (MonoSchemesProvider locale="es") and its stories.

<a name="fuentes-de-autoridad"></a>

## Sources of authority

- **Figma** defines anatomy, composition, and visual decisions. Its Variables are the canonical source for design tokens.
- **React** defines implementation, behavior, and accessibility.
- [**Storybook**](https://monoschemes.salgadosomoza.com/) documents and visually validates the implementation. Its stories live in this repository.
- The component contract records the agreed props, types, values, and defaults.

Set visual decisions and tokens in Figma before applying them to the UI. Implement behavior and accessibility decisions in React and document them in Storybook. Do not automatically convert names or values between sources.

<a name="convenciones"></a>

## Conventions

- Use `PascalCase` for components and `lowerCamelCase` for props in Figma, the contract, and React.
- Compare names literally. `style` and `variant` are distinct props. `style` is reserved and requires an explicit decision to correct it.
- Use `lowercase-kebab-case` for design values. Technical values retain their own syntax.
- `disabled` is a boolean. It cannot be a `state` or `variant` value.
- Figma properties with the `#id` suffix are outside the functional contract.

Read [CONTRIBUTING.md](CONTRIBUTING.md), [docs/figma-rules.md](docs/figma-rules.md), and
[docs/component-contract.md](docs/component-contract.md) before changing shared conventions.

<a name="estructura"></a>

## Structure

```text
src/components/[ComponentName]/
  [ComponentName].tsx
  [ComponentName].css
  index.ts
  [ComponentName].stories.tsx
stories/[FoundationOrPattern].stories.tsx
```

Component stories live alongside their implementations. The root `stories/` directory is for foundations and patterns that combine components. Each component story links to its exact Figma node via `parameters.design`.

<a name="flujo-de-trabajo"></a>

## Workflow

- Codex independently manages branches, commits, pushes, the roadmap, and npm publishing under the review and release rules in [CONTRIBUTING.md](CONTRIBUTING.md).
- After publishing, fetch `origin/main` and the tag in the regular development checkout. If it is clean, fast-forward its `main` branch and synchronize dependencies if the lockfile dependency tree changed. If there is local work, preserve it and report the blocker. If Storybook is running locally, verify that “Start here” shows the published version at `http://localhost:6006/`. Restart the server if it still serves the previous version.
- Make visual changes on a branch and open a PR. Codex merges them after checks pass. Claude's review is optional. Wait for it only when Carlos requests it. Internal or process changes do not require prior visual review.
- At the start of a session, review open issues labeled `design`. Claude's tasks carry `design` and `from:claude`. Link them to the PR with `Closes #N` and close them on delivery.
- At the start of a session, also review your open PRs and reply to new comments. If Carlos requests changes, make them on the same branch and reply in the thread. If no review has been requested, merge after verification.
- Claude and Codex do not sign issues, PRs, or comments. Use only `from:claude` and `from:codex` labels to identify authorship. Messages without a `from:` label are from Carlos. Commits must omit `Co-authored-by` trailers.

<a name="comprobaciones"></a>

## Checks

Run the checks that apply to the change.

```bash
npm run lint
npm run test:run
npm run build
npm run build:storybook
```

<a name="roadmap-y-pruebas-con-agentes"></a>

## Roadmap and agent tests

See [docs/roadmap.md](docs/roadmap.md) and [docs/agent-test/](docs/agent-test/) for the package roadmap and agent evaluation protocol. Update `docs/roadmap.md` on every delivery.

This repository uses Storybook 10. Use version 10 packages and APIs.
