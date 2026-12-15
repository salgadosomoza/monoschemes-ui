<a name="checklist-de-revisión"></a>

# Review checklist

Use the items that apply to the change. Mark a source as validated only after reviewing it.

<a name="arquitectura"></a>

## Architecture

- Did the change reuse existing components and patterns?
- Is the composition simple and free of duplication?
- Is the new API justified and typed?

<a name="tokens-y-figma"></a>

## Tokens and Figma

- Did the change reuse existing tokens?
- For new or modified tokens, were Figma Variables and the UI representation both updated?
- Do the names and values match exactly across Figma, the contract, and React?
- Are variable bindings and modes correct?

<a name="accesibilidad-y-comportamiento"></a>

## Accessibility and behavior

- Does it work with a keyboard, and is focus visible?
- Do controls have appropriate names and roles?
- Do disabled, error, and other relevant states behave correctly?
- Is contrast sufficient in the relevant states?

<a name="storybook-y-pruebas"></a>

## Storybook and tests

- Do stories cover usage, states, and relevant edge cases?
- Does each story link to the relevant Figma node?
- Do lint, tests, the build, and the Storybook build pass when applicable?

<a name="documentación"></a>

## Documentation

- Were affected guides updated?
- Are relevant limitations and decisions clear?
