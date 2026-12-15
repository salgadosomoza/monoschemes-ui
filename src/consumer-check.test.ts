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

describe('primary actions per view', () => {
  const check = (source: string) => inspectSources([{ file: 'View.tsx', source }], stylesheet);

  it.each(['Modal', 'Drawer', 'ConfirmDialog', 'Popover'])('gives %s its own primary action', overlay => {
    expect(check(`function Page() {
  return <main>
    <Button label="Create" />
    <${overlay}><Button label="Save" /></${overlay}>
  </main>;
}`)).toEqual([]);
  });

  it('names both actions and their lines when one page has two primaries', () => {
    expect(check(`const Page = () => <main>
  <Button label="Create" />
  <Button variant={'primary'} label={'Send'} />
</main>;`)).toEqual([expect.objectContaining({
      id: 'primary-count',
      line: 3,
      message: 'Use one primary action per view. Found "Create" (line 2) and "Send" (line 3).',
    })]);
  });

  it('keeps distinct component functions in the same file separate', () => {
    expect(check(`function Page() { return <Button label="Create" />; }
const OtherPage = () => <Button label="Save" />;`)).toEqual([]);
  });

  it('counts overlay triggers and inline render callbacks in the current page', () => {
    expect(check(`const Page = () => <main>
  <Popover trigger={<Button label="Open" />}><Button label="Save" /></Popover>
  {items.map(item => <Button label="Create" />)}
</main>;`)).toEqual([expect.objectContaining({ id: 'primary-count', line: 3 })]);
  });
});
