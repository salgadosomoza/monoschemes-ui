<a name="protocolo-de-la-prueba-con-agentes"></a>

# Agent evaluation protocol

<a name="hipótesis-y-rondas"></a>

## Hypothesis and rounds

**H1 (F-04):** An agent starting without context builds correct screens in fewer steps and with fewer errors when it has the agent package in addition to the npm package. The results support the hypothesis if system errors drop by at least 50% and fidelity improves by at least 3 out of 12 points, with no decrease in completed tasks.

- **Round 1:** Eight attempts with `@monoschemes/ui@0.0.1`. The published CSS omitted token definitions and `claude-mem` shared context between attempts, so this round serves as a historical diagnostic only.
- **Round 2:** Four attempts, one per task, with `@monoschemes/ui@0.0.2`. This is the valid baseline before the agent package.
- **Comparison round:** Repeat the same tasks after publishing step 2. Use round 2 as the baseline.

<a name="condiciones-de-ejecución"></a>

## Session conditions

1. Start four fresh Claude Code sessions, one per task, in `t1-login`, `t2-ajustes`, `t3-dashboard`, and `t4-landing`.
2. Turn off `claude-mem` so attempts do not share instructions.
3. Keep instructions outside the working folders.
4. Paste the entire prompt as the first message. Do not add context or intervene during the task.
5. If the agent asks for a decision, reply exactly “Decide for yourself and continue.”
6. Export the full transcript and keep the code from each attempt.
7. For this round, Codex started sessions with Carlos's explicit authorization. For future rounds, Codex needs Carlos's authorization to start or guide attempts.
8. Do not modify the round folders. Save analyses and results in this repository.

<a name="tareas-y-prompts-exactos"></a>

## Tasks and exact prompts

The prompts below are English translations of the prompts used in the original rounds.

### T1 · Login (t1-login)

> Build this screen with the already installed @monoschemes/ui library. Use its components and tokens. Do not add any other UI libraries or custom styles except for layout. It must work in light and dark themes. When finished, list the components you used.
>
> Screen: A login with email, a password field with show/hide, a “Remember me” checkbox, a primary “Sign in” button, a “Forgot your password?” link, and an error message for invalid credentials.

Expected components: `FormInput`, `FormPassword`, `FormCheckbox`, primary `Button`, `Link`, and `InlineNotification`.

<a name="t2--ajustes-t2-ajustes"></a>

### T2 · Settings (t2-ajustes)

> Build this screen with the already installed @monoschemes/ui library. Use its components and tokens. Do not add any other UI libraries or custom styles except for layout. It must work in light and dark themes. When finished, list the components you used.
>
> Screen: Settings with General and Notifications tabs. In General, include a name, a language selector, and Light, Dark, and System theme options. In Notifications, include three toggles. Add Save and Cancel buttons.

Expected components: `Tabs`, `FormInput`, `FormSelect`, `SegmentedControl`, `FormToggle`, and `Button`.

### T3 · Dashboard (t3-dashboard)

> Build this screen with the already installed @monoschemes/ui library. Use its components and tokens. Do not add any other UI libraries or custom styles except for layout. It must work in light and dark themes. When finished, list the components you used.
>
> Screen: A dashboard with an app header and side navigation, three metrics, a campaign table with search, a multi-select status filter, pagination, and an empty state for no filter matches.

Expected components: `AppHeader`, `SideNav`, `Stat`, `FormSearch`, `FormMultiSelect`, `Table`, `Pagination`, and `EmptyState`.

### T4 · Landing (t4-landing)

> Build this screen with the already installed @monoschemes/ui library. Use its components and tokens. Do not add any other UI libraries or custom styles except for layout. It must work in light and dark themes. When finished, list the components you used.
>
> Screen: A landing page with a hero that contrasts with the page in both themes. Include a large headline and call to action, three feature blocks, a pricing section with two options, and a minimal footer.

Expected components: a `data-theme="inverse"` zone, `Text` with display-2/display-3, `Button`, `Card/Feature`, `Card`, and minimal `Footer`. Check the hero in two captures. It should be dark in Light and light in Dark. If a task variant requires an always-dark hero, the rubric accepts `data-theme="dark"` and requires it to remain dark in both captures.

<a name="métricas-por-intento"></a>

## Metrics per attempt

| Metric | Record |
|---|---|
| Complete | Yes or no based on whether the requested screen is implemented and builds. |
| Steps | Agent actions extracted from the transcript. Record N/D if the TUI format prevents a reliable count. |
| Time | Final duration reported by Claude Code. Do not add duplicate timings from TUI redraws. Record N/D if it cannot be verified. |
| System errors | Count invented props or components (including `tsc` findings), invented tokens or raw colors, wrong components, missing package CSS, MonoSchemes geometry violations, and accessibility failures. Record evidence and counts. |
| Fidelity | 0–12: components, tokens, visual principles, and light/dark behavior, each scored 0 to 3. Codex reviews the code and compares visuals when captures exist. |
| Interventions | User messages after the first. The protocol expects zero. Record the text and context if any occur. |

The script also records imports from `@monoschemes/ui`, whether `style.css` is imported, local token definitions, raw color values, `border-radius`/`box-shadow` declarations, availability and results of `tsc --noEmit`, and additional dependencies.

<a name="herramienta-de-análisis"></a>

## Analysis tool

From the repository root, run the following.

```bash
node docs/agent-test/score.mjs /ruta/a/runs
```

The script leaves the supplied folders intact. For `tsc --noEmit`, it creates a temporary copy of the project and links its dependencies, keeping build-info files out of the round. A person reviews the code and available captures to determine task completion and visual fidelity.
