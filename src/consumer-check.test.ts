// @vitest-environment node
import { describe, expect, it } from 'vitest';
// The executable belongs to the package's bin entry, outside the TypeScript library.
// @ts-expect-error The JavaScript executable does not ship TypeScript declarations.
import { inspectSources } from '../bin/monoschemes.mjs';

const stylesheet = ':root { --color-bg-page: white; --radius-none: 0; }';

const fixtures = [
  ['raw-color', 'theme.css', 'p {\n color: #333;\n}', 'p {\n color: var(--color-bg-page);\n}'],
  ['raw-color', 'View.tsx', '<div\n style={{ color: "black" }} />', '<div\n style={{ color: "var(--color-bg-page)" }} />'],
  ['unknown-token', 'theme.css', 'p {\n color: var(--imaginary);\n}', 'p {\n color: var(--app-local);\n}'],
  ['radius', 'theme.css', 'p {\n border-radius: 4px;\n}', 'p {\n border-radius: var(--radius-none);\n}'],
  ['field-label', 'View.tsx', '<form>\n<FormInput />\n</form>', '<form>\n<FormInput label="Email" />\n<FormField />\n</form>'],
  ['icon-button-label', 'View.tsx', '<div>\n<Button iconOnly />\n</div>', '<div>\n<Button iconOnly label="Close" />\n<ButtonIcon aria-label="Close" />\n</div>'],
  ['primary-count', 'View.tsx', '<Button />\n<Button variant="primary" />', '<Button />\n<Button variant="secondary" />'],
  ['nested-inverse', 'View.tsx', '<main data-theme="inverse">\n<div><section data-theme="inverse" /></div>\n</main>', '<main data-theme="inverse" />\n<section data-theme="inverse" />'],
] as const;

describe('consumer check', () => {
  it.each(fixtures)('detects %s in %s and accepts the corrected fixture', (id, file, invalid, valid) => {
    const localTokens = { file: 'tokens.css', source: ':root { --app-local: var(--color-bg-page); }' };
    expect(inspectSources([{ file, source: invalid }, localTokens], stylesheet)).toEqual([
      expect.objectContaining({ file, id, line: 2 }),
    ]);
    expect(inspectSources([{ file, source: valid }, localTokens], stylesheet)).toEqual([]);
  });
});
