<a name="monoschemes--roadmap-de-diseño-ui-y-agentes"></a>

# MonoSchemes · Design, UI, and agent roadmap

Updated 15 December 2026.

<a name="cómo-usar-este-roadmap"></a>

## How to use this roadmap

This is the single source for MonoSchemes status, priorities, and next actions. It covers design and code for `monoschemes-ui`, the package, and agent tests.

- **Figma/FigJam** holds ideas, specifications, explorations, and visual tests. Figma remains the visual authority.
- **This roadmap** records completed, upcoming, and parked work.
- **Google Sheets** records decisions and learnings in “MonoSchemes · Registro de decisiones” → “Registro”. Keep the task list here. [Decision log](https://docs.google.com/spreadsheets/d/1ikcrIwANXxgAbemlEyYaduw7WdIrOqd1jYdNTBLUR5w/edit).
- **GitHub** tracks work through issues, branches, PRs, and review comments. **Code and Storybook** record the implementation and make it verifiable.
- Codex handles `monoschemes-ui` development, process, roadmap, and releases. Claude and Carlos handle Figma design, UI/UX improvements, and visual and accessibility review.
- Develop visual changes to components, tokens, styles, stories, and UI recipes on a branch with a PR. Merge after running checks. Claude's review is optional. Request it only if Carlos asks.
- Update this roadmap on every delivery. Statuses show current work. Record decisions and learnings in Sheets without duplicating them here.

<a name="canal-claude--codex-y-autoría"></a>

### Claude ↔ Codex handoff and authorship

- Design tasks are issues in `salgadosomoza/monoschemes-ui` labeled `design` and `from:claude`. At the start of a session, Codex reviews open `design` issues, links each issue to its branch or PR, and closes it on delivery. Carlos relays tasks manually until Claude uses GitHub directly.
- Visual PRs include `Closes #N`. If asked to review, Claude comments with captures and Figma nodes. Codex fixes issues on the same branch and replies in the threads.
- Codex, Claude, and Carlos use the GitHub account `salgadosomoza`. Claude and Codex do not sign issues, PRs, or comments. Use only `from:claude` and `from:codex` labels to identify authorship. Messages without a `from:` label are from Carlos. (F-23)
- Claude uses GitHub only for issues, review comments, and labels. Claude does not commit, push, merge, or change repository settings.

References: [FigJam roadmap](https://www.figma.com/board/5e0OseT7Eu8XjlEtpJofVx/MonoSchemes-kit?node-id=1237-938), [Figma visual library](https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit), and [decision F-04](https://docs.google.com/spreadsheets/d/1ikcrIwANXxgAbemlEyYaduw7WdIrOqd1jYdNTBLUR5w/edit?gid=3000#gid=3000).

<a name="siguiente-acción"></a>

## Next action

| Status | Work | Current state | Next action |
|---|---|---|---|
| Done | FormDate range (#121) | FormDate accepts `type="date-range"`. | |
| Done | List (#122) | List and ListItem group rows of the same kind. | |
| Done | Popover (#124) | Anchored panel with short text and up to two actions. | |
| Done | ConfirmDialog (#125) | Confirmation dialog for destructive actions. | |
| Done | Charts (#126) | BarChart and LineChart for simple monochrome charts. | |
| Done | Renaming to patterns (#134) | The guide and contract use `patterns`. | |
| Done | API and per-view check (#151) | 0.11.0 aligns props and keeps the previous ones compatible. | Maintainer documentation translated to English in #152. |
| Done | Closed trial follow-up (#148) | 0.10.2 fixes mobile tabs and improves the Settings pattern and skill. | Continue with phase 2. |
| Done | Types and Settings guide (#146) | 0.10.1 fixes NodeNext resolution and documents theme, language, and settings. | Repeat the phase 1 closed trial with the published package. |
| Done | 0.10.0 release (#142) | npm published 0.10.0 as `latest` with the CLI, patterns, and new components. | Keep the template aligned with each release. |
| Done | Combobox and mono scale (#20, #23) | FormCombobox and the JetBrains Mono scale for Kbd and CodeBlock are implemented and tested. | Keep the contract, docs, and styles aligned with Figma. |
| Done | Pending #13, #14, and #16 | CommandPalette (#13, PR #19), the Vite template (#14, PR #14), and Drawer (#16, PR #21) are in `main`. | Keep stories and the contract aligned with the system. |
| Done | EmptyState and 0.2.0 release (#17) | Centered title and description with regression coverage. The package includes CommandPalette, Drawer, and the updated template. npm published 0.2.0 as `latest` through Trusted Publishing. | Keep the template version aligned with future releases. |
| Done | Visual review of alignment and the `inverse` zone | Carlos reviewed AppHeader without navigation, FormSearch, Pagination, and FormSelect in Light and Dark. The `inverse` zone was also verified visually in both themes. | Track future visual discrepancies as separate tasks. |
| Done | Focused check of `inverse` comprehension | A separate prompt required a dark hero in Light and a light hero in Dark without naming `inverse`. Claude Code consulted the package docs, chose `data-theme="inverse"`, and the result was verified visually in both themes. Build and lint passed. | Keep R2/R3 as historical results. One test cannot establish causality, and the prompt differed. |
| Done | Decision log and results handoff | Sheets holds the three comparison rounds, focused check R4, and current color audit status. The initial plan was archived, and the duplicate K-09 decision removed. | Keep the data in Sheets and use this file for current priorities. |
| Done | Table redesign | PR #7 merged after visual approval. It includes sorting, selection, search, pagination, and states, and closes issues #1 and #5. | Keep stories and the contract aligned with future improvements. |
| Done | TagGroup | PR #9 merged after visual approval and closes issues #2 and #6. | Keep stories and the contract aligned with future improvements. |
| Done | Storybook organization | PR #10 organizes stories into the eight Figma categories and applies the order Claude reviewed. | Keep future stories consistent with this structure. |
| Done | Responsive typography, image ratio, and Button loading (#62, #63, #65) | `Text` applies T-06 and T-07, `Image` accepts `ratio`, and `Button` centers its loading indicator. | Migrate uses of `Image.type` to `Image.ratio`. |
| Done | Patterns stories (#81) | Fourteen recipes have approved Figma references and desktop and mobile views in Storybook. Login, Settings, Dashboard with filters, and Responsive card grid were added in #92. | Add new recipes once their Figma references are approved. |
| Done | Recipes and DescriptionList | Seven recipes and DescriptionList are integrated. The dashboard recipe uses Table search, selection, and pagination. Detail includes Map and the address in the Location block (#43). | Keep examples aligned with future APIs. |
| Done | Foundations T-04 and T-05 (#49) | Dividers use a subtle border, control borders and focus have contrast, and line heights use multiples of 4 px. | Keep CSS and JSON tokens aligned with Figma. |
| Done | Downloads with Link (#44) | Link accepts `href` and `download` for native downloads. | Adopt the CV download link when the website updates the package. |
| Done | Vite starter template | PR #14 is merged. The dependency and lockfile point to `@monoschemes/ui` 0.10.0. The template uses `DescriptionList` and the responsive `Text` scale. | Keep the template version aligned with each release. |
| Done | Automated token and contract verification | `npm run check:design-system` validates primitive and CSS token references and the basic contract shape. CI runs lint, type checks, tests, builds, `check:dist`, the smoke test, and this validation on PRs and pushes to `main`. | Extend only for a specific, verifiable rule. Continue reviewing Figma and visual accessibility explicitly. |
| Done | [Public Storybook](https://monoschemes.salgadosomoza.com/) (#45) | Workers Builds serves Storybook and /llms.txt. #54 added Start here, brand metadata, and four Docs pages. | Expand the Docs with examples and guidelines. Agents covers the six Figma frames across eight Docs pages (#64). |
| Blocked | Code Connect (#69) | The API rejected connecting Button on the Professional plan and required Organization or Enterprise. Stories and the contract retain their Figma links. | Retry a simple connection if the plan changes or Figma announces Professional support. |
| Done | R5 adjustments (#70–#78) | Integrated the compact Logo, Text tones, fluid fields, Rating, Map, FeatureCard, Stat, Stepper, and theme switcher. The Vite template uses 0.9.0. | Keep examples aligned with the package. |
| Done | Localization (#71) | en/es packs, visible and accessible labels, regional formats, legacy prop warnings, and the Storybook locale switcher. | Translate each application's copy and maintain component coverage for new strings. |
| Done | Search Console preparation (#84) | Published the verification file, robots.txt, sitemap, and metadata. | Verify ownership and submit the sitemap in Search Console from the owner's account. |
| Done | Design backlog from agent tests (#27) | Priorities were ordered here and split into separate designed tasks. | Start each item only when its design can be verified. |

| Done | Responsive Footer (#80) | 16/24/64 spacing by breakpoint and a wrapping bottom row. | Keep stories for both variants at 375 px. |

| Done | Checkbox, Radio, and Toggle shapes (#86) | Native control shapes, accessible error, aligned states, and a forced-colors check. | Migrate the deprecated alias to `indeterminate`. |

| Done | 0.9.0 release | Published as `latest`. Includes selection controls (#89), full localization (#85, #90), and Patterns stories (#83). | Keep the template aligned with each release. |
| Done | 0.9.0 review (#97–#100) | Published in 0.9.1. | |
| Done | Agent tools (#102–#105) | Generated references from the contract, a component finder in the skill, Storybook manifests, and `monoschemes check`. | Update references when the contract changes. |
| Done | Composition with Stack and Inline (#112) | Layout uses token-based spacing and Patterns examples have migrated. Grid accepts the same tokens. | Migrate the Vite template separately. |
| Done | Stack, Inline, and List Figma references (#140) | Stack, Inline, List, and ListItem link to their own library components. | |
| Done | PageHeader (#120) | Page header with breadcrumb, title, subtitle, and a responsive row for metadata and actions. | |
| Done | Mobile PageHeader and Footer (K-70, #137) | PageHeader uses an h4 title below 768 px. Both components link to the mobile designs. | |
| Done | Page patterns (#135) | App page, Marketing page, and Docs page in Storybook and the package guide. | |
| Done | Badge (#123) | Accessible counts and dots for tabs and navigation links. | |

<a name="diseño-y-sistema-de-componentes"></a>

## Design and component system

<a name="hecho"></a>

### Done

- UI packages 1–6 are implemented and versioned. They include controls, content, and navigation, Calendar in Form/Date, new fields, Stepper, and Mega menu.
- Semantic Light/Dark tokens, the `data-theme="inverse"` zone, and the square-corner principle are implemented. `--radius-full` is limited to round Avatar, Radio, and the Slider thumb.
- Accordion is atomic. The `components.json` contract records Figma nodes and props, and stories document the components.
- Figma has usage descriptions and visual test pages for Tabler Icons, the TTS landing page, the speed test, and the recreation of salgadosomoza.com.
- Sheets records the main decisions and references: F-01–F-04, C-01–C-08, R-01–R-03, K-01–K-27, T-01–T-02, I-01–I-04, and M-01. It also retains superseded decisions such as K-08 and R-01 for traceability.
- Figma/FigJam visual exploration remains open for component and page experiments. Frames do not determine roadmap status. A proposal becomes active only when it is recorded here with a next step.

<a name="backlog-de-diseño"></a>

### Design backlog

| Status | Topic | Scope or criterion |
|---|---|---|
| Done | Toast | Implemented the Figma design (K-27, C-08, I-04) with icons and semantics per type, visual error treatment, and Light, Dark, and `inverse` presentation. |
| Done | C-05 color decisions | C-05 is closed as recorded in the Sheet. D2 uses `border/default`, D3 uses `bg/inverse`, and D4 uses the text color for underlines and `border-focused` for focus. Divider, Modal, ProgressBar, and Button already comply, so no new tokens are needed. |
| Done | Tooltip | Designed and implemented under K-28 with keyboard access, adaptive placement, and Light, Dark, and `inverse` support. |
| Done | Popover | Implemented in #124 for a real use case: an anchored panel with short text and up to two actions. |
| Done | CommandPalette and Drawer | CommandPalette (#13, PR #19) and Drawer (#16, PR #21) are implemented and in `main`. |
| Done | FormCombobox (#20) | Single-choice selector with accent-insensitive search, an accessible list, and results, empty, and remote loading states. |
| Done | Mono scale (#23) | Added mono/caption, mono/body 2, and mono/body 1. Kbd and CodeBlock use JetBrains Mono. |
| Conditional | Narrow Footer | Review Footer at 960 px if the use case returns. |
| Done | Figma Community publication | Published as [MonoSchemes · Monochrome UI Kit](https://www.figma.com/community/file/1706316593970846496/monoschemes-monochrome-ui-kit). | Keep the listing and Figma file aligned with future releases. |
| Backlog | Archiving monoschemes-kit | The system lives in Figma and `monoschemes-ui`. Make the Kit repository read-only when the archive notice and README are ready. |
| Done | TagGroup issue | PR #9 closed issues #2 and #6 when it merged into `main`. |
| Done | Discoverability, icons, and Card/Image (#27, #28) | “Use for” descriptions, six new icons, Card/Image, and the Listing card recipe are in main. |
| Done | Gallery and Gallery/Viewer (#29) | featured/grid/mobile variants and a modal viewer with keyboard support, thumbnails, focus, and touch gestures. Gallery fills the available desktop width (#43). |
| Done | Map and MapMarker (#31) | PR #35 merged. Provider-independent frame, neutral canvas, attribution, aspect ratios, and selectable markers. |
| Done | Rating and RatingInput (#33) | PR #35 merged. Read-only half-star ratings and accessible 1–5 star input. |
| Done | Agent components (#38) | PR #40 merged. Dedicated thread and panel, messages, Composer, statuses, tools, permissions, and voice callbacks. |

| Done | Responsive grid (#57) | Grid, GridItem, and Container with 4/8/12 columns, a minimum-width card grid, and deprecated preset migration. |
| Done | `inverse` zone discoverability (#58) | The Featured section recipe documents adaptive contrast and fixed themes. T4 specifies behavior in both themes. |
| Done | Cookie preferences (#59) | CookieBanner and CookiePreferences provide bar, card, dialog, and inline panel presentations with callbacks. |
| Done | Experience entry (#60) | The Experience entry recipe and Storybook show single and grouped roles in Light and Dark. The CV migration remains in salgadosomoza-web. |
| Done | Prose (#61) | Prose applies reading styles to semantic HTML and rendered Markdown in a 680 px column. |

Figma test pages are exploration references. Add new tests there when they cover a concrete case.

<a name="paquete-y-pruebas-con-agentes"></a>

## Package and agent tests

<a name="flujo-de-entrega-y-publicación-f-05"></a>

### Delivery and publishing workflow (F-05)

- Develop visual changes to components, tokens, styles, and stories on a branch with a PR. Codex merges after checks pass. Claude's review is optional unless Carlos requests it.
- Internal or process changes such as CI, scripts, docs, tests, and refactors without visual effects can merge without prior visual review.
- A release requires passing tests, lint, typecheck, build, `check:dist`, and the tarball installation smoke test, plus a new semver version and a `CHANGELOG.md` entry.
- GitHub Actions uses npm Trusted Publishing (OIDC) in `.github/workflows/publish.yml`, restricted to `salgadosomoza/monoschemes-ui`. Version 0.6.0 was published with provenance. Tag `v0.7.0` triggers publication of Container, Grid, cookie consent, and Prose. The workflow checks lint, types, tests, builds, `check:dist`, and the tarball smoke test before publishing without a persistent token.
- `0.0.0-stage`: Checked on npm on 23 Nov 2026. This version was never published, so there is no test release to deprecate.

<a name="hecho-1"></a>

### Done

- `@monoschemes/ui` can be installed and consumed. Versions `0.1.0` and `0.1.1` are published on npm.
- Version 0.1.1 includes the InlineNotification error state, tokens and themes in the published CSS, the contract, consumer docs, `llms.txt`, recipes, and the Claude Code skill. Version 0.2.0 was published with OIDC on 22 Nov 2026 and includes CommandPalette, Drawer, and the updated Vite template. Version 0.3.0 was published with OIDC and provenance on 23 Nov 2026 and includes FormCombobox, CardImage, Gallery, Map, and Rating. Version 0.4.0 was published with OIDC and provenance on 23 Nov 2026 and adds Agents v1. Version 0.5.0 includes changes from #43, #44, and #49.
- **Round 1 · 0.0.1:** 8 diagnostic attempts contaminated by `claude-mem`, so this round cannot serve as a baseline. The main issue was published CSS without token definitions.
- **Round 2 · 0.0.2:** 4/4 completed apps, 47/48 fidelity, and 1 system error in T4 from using fixed `data-theme="dark"` for an `inverse` zone.
- **Comparison round · 0.1.1:** 4/4 completed apps, 47/48 fidelity, and 1 system error from the same fixed `dark` zone in T4. This sample supports neither hypothesis H1 nor a general conclusion that the agent package is ineffective.
- **Focused check · 19 Nov 2026:** T4 was repeated with an explicit visual criterion (dark on a Light page, light on Dark) without naming `inverse`. Claude Code consulted the README, `llms.txt`, guide, and recipe and chose `data-theme="inverse"`. Codex verified both themes visually. Build and lint passed. This run cannot be compared directly to other rounds or isolate the effect of each document.
- The latest friction review led to integration improvements in commit `2c09750`. Sheets holds per-attempt data, scores, and issues. The [methodology summary](agent-test/results.md) records conclusions and limits without duplicating rows.
- After consolidation, Sheets is the record of detailed results and audits. This file keeps conclusions, limits, and actions without duplicating measurement rows.

<a name="backlog-de-agentes"></a>

### Agent backlog

| Status | Work | Next step |
|---|---|---|
| Done | Results log | Rounds and audits are consolidated in Sheets. This roadmap and `docs/agent-test/results.md` retain the priorities and interpretation. |
| Done | Recipes and DescriptionList | The seven recipes and DescriptionList are integrated. The dashboard recipe uses Table's built-in search, selection, and pagination. | Keep examples aligned with API changes. |
| Done | Initial Vite template | PR #14 merged and updated for `@monoschemes/ui` 0.10.0. |
| Done | Automated contract and token verification | Validates local references and JSON shape. Continue to compare against Figma and review accessibility in Storybook. |
| After substantial changes | New comparison round | Repeat the same tasks and metrics only when instructions, recipes, or APIs change materially. Present the sample as small. |

<a name="ideas-aparcadas"></a>

## Parked ideas

- **pen.dev:** Optional experiment. Figma remains the visual source.
- **Figma ↔ code synchronization plugin:** Outside active work.

<a name="criterio-para-incorporar-ideas-desde-figma"></a>

## Criteria for bringing in Figma ideas

FigJam ideas and experiments do not automatically enter the backlog. Add them here when there is a specific need, a decision, or a verifiable next action. Metrics, per-attempt results, and detailed audits live in the relevant tabs in [Google Sheets](https://docs.google.com/spreadsheets/d/1ikcrIwANXxgAbemlEyYaduw7WdIrOqd1jYdNTBLUR5w/edit). Current and superseded decisions remain in `Registro`.
