<a name="prueba-de-consumo-del-paquete-para-agentes"></a>

# Agent package consumer smoke test

Updated 16 November 2026.

<a name="paquete-inspeccionado"></a>

## Package inspected

- Package: `@monoschemes/ui@0.0.2` (local tarball, without publishing to npm).
- Tarball: 138 files, 97.3 kB compressed and 452.4 kB unpacked.
- SHA-1: `d2c50f1148a3e9b27a17d80cfa344a73382c8eb5`.
- Includes `dist/`, the README, the license, `llms.txt`, the agent guide and recipes, the Claude Code skill, TypeScript declarations, and token/component JSON.
- Excludes the repository's root `AGENTS.md`, which contains maintainer instructions. The consumer guide is at `docs/agent-package/AGENTS.md`, linked from the bundled README and `llms.txt`.

<a name="instalación-limpia"></a>

## Clean installation

I installed the tarball in a temporary Vite + React + TypeScript project at `/private/tmp/monoschemes-agent-check/project`.

- `npm install` succeeded. npm reported no vulnerabilities.
- I imported `Button`, `FormInput`, `FeatureCard`, `Footer`, `Link`, `Text`, and `@monoschemes/ui/style.css`.
- `npm run build` (`tsc -b` and Vite's production build) succeeded without type or export errors.
- The installed package contained the guide, recipes, skill, `llms.txt`, component map, and token JSON.

<a name="prueba-de-uso-de-las-instrucciones-por-un-agente"></a>

## Testing how an agent uses the instructions

I started a fresh Claude Code Opus 5.5 session with `--safe-mode` in the temporary project. The first prompt asked it to read the README and `llms.txt`, follow the guide and landing recipe, and build a themed page.

The agent used `data-theme="inverse"`, `Text` with `display-2`, `FeatureCard`, `Button`, and `Footer variant="minimal"`. It used the package's spacing and color variables for layout. It added no other UI library or custom color tokens. TypeScript and the production build passed.

The test found that the component map listed only the old display value for `Text`. I updated the map and guide to include `display-1`, `display-2`, and `display-3` and deprecate `display`. I rebuilt the tarball and installed the corrected version. The installed `components.json` contains the updated values.

This documentation and usage check is separate from the four-task baseline and the future comparison round.

<a name="pendiente"></a>

## Pending

The version bump, npm account setup, login, package publication, GitHub release, and comparison round remain pending until the package is reviewed.
