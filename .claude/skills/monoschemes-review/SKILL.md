---
name: monoschemes-review
description: "Review MonoSchemes UI changes before merging. Find API, accessibility, token, Figma, and Storybook issues and regressions."
disable-model-invocation: false
metadata:
  internal: true
---

# MonoSchemes UI Review

Perform a read-only review. Read `docs/review-checklist.md` and the affected files before reporting findings.

<a name="revisión"></a>

## Review

- Prioritize bugs that can cause incorrect behavior, regressions, or accessibility problems.
- Check prop and value consistency without transforming names or inventing equivalences.
- Review token usage and alignment with Figma when data is available.
- Review Storybook stories and documentation for the relevant states.
- Check configuration and dependency changes that affect builds, lint, or tests. Run commands only if the user requests it.
- Separate confirmed findings from questions and unverifiable areas.

<a name="salida"></a>

## Output

List findings first with severity, approximate file and line, observable effect, and reason.
Then summarize what you reviewed and any limitations. Explicitly say if there are no findings.

Keep files and Figma read-only. Keep the review focused on findings instead of proposing a full rewrite.
