<a name="contribuir-a-monoschemes-ui"></a>

# Contributing to MonoSchemes UI

This guide describes the public workflow for proposing changes to `@monoschemes/ui`.

<a name="antes-de-cambiar"></a>

## Before making changes

1. Read the [repository instructions](AGENTS.md) and [design rules](docs/design-principles.md).
2. Look for matching components and patterns before adding an abstraction.
3. Identify the source of authority. Figma governs appearance and tokens, React governs behavior and accessibility, and Storybook governs documentation and visual validation.
4. If a decision affects a component API, record the agreed names, types, values, and defaults in the component contract.

<a name="flujo-de-trabajo"></a>

## Workflow

- For visual or token changes, update Figma Variables and the relevant design first. Then update the token JSON and React implementation.
- Implement behavior or accessibility changes in React and document the states in Storybook. Update Figma when the designed interaction or appearance also changes.
- Do not automatically convert names or values between sources. When they differ, settle the decision explicitly before applying the change elsewhere.
- Keep stories linked to the relevant Figma node through `parameters.design`.

<a name="revisión-integración-y-publicación-f-05"></a>

### Review, integration, and publishing (F-05)

- Develop visual changes on a dedicated branch and open a PR. Codex can merge after checks pass. Request visual review only if Carlos asks for it.
- Internal or process changes such as CI, scripts, docs, tests, and refactors without visual effects need no prior visual review. Codex can merge them according to the roadmap.
- Follow the task format (F-34) in `.github/ISSUE_TEMPLATE/task.md`. Each issue has one deliverable and a “Done when” checklist. The specification must settle all decisions and exclude research tasks. Clean up the parts you touch within scope. For API, contract, or visual changes outside scope, open a `from:codex` issue with a one-line reason. Run the checks that apply to the change. Run the full suite when publishing. Copy any docs, roadmap, or CHANGELOG text supplied in the issue verbatim. Open one PR per issue.
- Handle Claude's design tasks as issues labeled `design` and `from:claude`. Include `Closes #N` in the PR. Make corrections on the same branch and reply to comments. At the start of a session, Codex reviews open issues labeled `design`.
- Claude and Codex do not sign issues, PRs, or comments. Use only `from:claude` and `from:codex` labels to identify authorship. Messages without a `from:` label are from Carlos. Commits must omit `Co-authored-by` trailers.
- Publish only after tests, lint, typecheck, build, `check:dist`, and the package installation smoke test pass. Each release needs a new semver version and a `CHANGELOG.md` entry.
- Use npm Trusted Publishing through OIDC in GitHub Actions. npm generates provenance automatically for this public package in a public repository. Register the GitHub publisher on npmjs.com with owner `salgadosomoza`, repository `monoschemes-ui`, and the exact workflow name under `.github/workflows/`. The environment is optional. The job needs `id-token: write`, a GitHub-hosted runner, and npm CLI ≥ 11.5.1 with Node ≥ 22.14.0. Do not publish with persistent credentials before validating OIDC. If an urgent release requires one, create a granular token scoped to this package and publication only. Store it only as a GitHub secret, keep it out of `.npmrc` and the repository, and revoke it when finished.

<a name="comprobaciones-locales"></a>

## Local checks

From the repository root, run the applicable checks.

```bash
npm install
npm run lint
npm run test:run
npm run build
npm run build:storybook
```

Describe any limitations when opening a pull request.

<a name="documentación-de-referencia"></a>

## Reference documentation

- [Project context](docs/project-context.md)
- [Component contract](docs/component-contract.md)
- [Figma rules](docs/figma-rules.md)
- [Review checklist](docs/review-checklist.md)
