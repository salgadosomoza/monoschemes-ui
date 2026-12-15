<a name="contrato-de-componentes"></a>

# Component contract

The contract records the decisions agreed for each component's public API. A Storybook story documents usage and states. The contract remains the reference for API decisions.

<a name="responsabilidades"></a>

## Responsibilities

### Figma

- Defines visual anatomy, composition, variants, and design properties.
- Uses `lowerCamelCase` for prop names and `lowercase-kebab-case` for design values.
- Represents `disabled` as a boolean.

### React

- Implements behavior and exposes a typed TypeScript API.
- Keeps agreed names and values verbatim, without automatic aliases or conversions.
- Provides semantics and accessible states.

### Storybook

- Documents props, values, states, examples, and relevant edge cases.
- Includes stories whose `parameters.design` links to the corresponding Figma node.

<a name="datos-que-registra-el-contrato"></a>

## What the contract records

The agreed contract must describe each component's:

- name and Figma node reference
- props, types, allowed values, and defaults
- relevant states and observable behavior

The current contract is in [`src/tokens/components.json`](../src/tokens/components.json), alongside the UI tokens. Until the file is available in your checkout, use this page to define the criteria. Check the file itself to confirm it exists in the repository.

<a name="definición-de-terminado"></a>

## Definition of done

A component is ready when its design and API are agreed, React implements accessible behavior,
Storybook documents the relevant states, and the applicable checks pass.
