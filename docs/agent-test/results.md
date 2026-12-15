<a name="pruebas-de-adopción-con-agentes--resumen"></a>

# Agent adoption tests · Summary

Per-attempt records, times, scores, library issues, and friction tracking are in the [agent test tab in Google Sheets](https://docs.google.com/spreadsheets/d/1ikcrIwANXxgAbemlEyYaduw7WdIrOqd1jYdNTBLUR5w/edit#gid=1506660771). This file records the method and interpretation for each round.

<a name="rondas"></a>

## Rounds

- **R1 · Historical diagnostic, package 0.0.1:** Shared memory and accidental access to external files contaminated 8 attempts. The published CSS omitted token definitions, so the round cannot serve as a clean comparison.
- **R2 · Valid baseline, tarball 0.0.2:** 4/4 completed apps. Build, lint, and TypeScript passed. Fidelity was 47/48. The only system error was in T4, where the agent used fixed `data-theme="dark"` for a zone that required `inverse`.
- **R3 · Comparison, npm 0.1.1 with guide, recipes, and skill:** 4/4 completed apps. Build, lint, and TypeScript passed. Fidelity was 47/48. The T4 error recurred. Commit `2c09750` later addressed the reported API friction. The inverse-zone guidance also became clearer, but documentation alone did not prevent the error in this sample.
- **R4 · Focused `inverse` check, 19 Nov 2026:** The repeated T4 prompt stated the intended visuals explicitly: a dark hero on a Light page and a light hero on a Dark page. It did not name the implementation. Claude Code consulted the README, `llms.txt`, the guide, and the recipe and chose `data-theme="inverse"`. Build and lint passed, and Codex confirmed the results in both themes. This is one run with a different prompt, so it cannot be compared directly to R2/R3 or attributed to documentation alone.

<a name="lectura-y-límites"></a>

## Interpretation and limits

R2 and R3 each ran four distinct tasks, too few repetitions to estimate variation between agents. The sample shows no improvement between versions and cannot establish that the guide is generally ineffective. Step counts are unreliable in the TUI format and remain N/D. Times are those reported at the end of each task. The test measures integration, checks, and implementation fidelity. It does not independently review every screen visually.

In R3, npm reported five high-severity vulnerabilities in dependencies inherited from the template. Dependencies were kept fixed to preserve the comparison.

<a name="próximo-uso"></a>

## Next use

Repeat the same four tasks only after material changes to the package, instructions, or recipes. R4 shows that the agent found and applied `inverse` when the expected visual result was explicit. As one case with a changed prompt, it neither establishes causality nor invalidates the historical results. Next, review the pending recipes and decide whether the initial Vite template remains useful. Record new measurements in Sheets and summarize them and their limits here.
