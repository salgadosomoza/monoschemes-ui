import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);
const site = 'https://monoschemes.salgadosomoza.com/';
const skill = 'https://github.com/salgadosomoza/monoschemes-ui/blob/main/skills/monoschemes-ui/SKILL.md';
const docs = component => `${site}?path=/docs/${component.storybook}`;
const publicComponent = component => !component.deprecated && !component.mappingOnly && !component.subcomponentOf;

function formatProp([name, prop]) {
  const values = prop.values?.map(value => JSON.stringify(value)).join(', ');
  const fallback = Object.hasOwn(prop, 'default') ? `, default ${JSON.stringify(prop.default)}` : '';
  return `- ${name} (${prop.type ?? 'object'}${values ? `: ${values}` : ''}${fallback})${prop.description ? `: ${prop.description}` : ''}`;
}

export async function renderLlms() {
  const [header, { components }] = await Promise.all([
    readFile(new URL('docs/agent-package/llms.header.md', root), 'utf8'),
    readFile(new URL('src/tokens/components.json', root), 'utf8').then(JSON.parse),
  ]);
  const all = Object.entries(components);
  const finder = all.filter(([, component]) => publicComponent(component));
  for (const [name, component] of finder) {
    for (const field of ['react', 'useFor', 'storybook']) {
      if (!component[field]?.trim()) throw new Error(`${name} is missing ${field} in components.json`);
    }
  }
  finder.sort(([a, first], [b, second]) => first.storybook.localeCompare(second.storybook, 'en') || a.localeCompare(b, 'en'));
  const table = ['| Component | React | Use for | Docs |', '| --- | --- | --- | --- |',
    ...finder.map(([name, component]) => `| ${name} | \`${component.react}\` | ${component.useFor.replaceAll('|', '\\|')} | [Docs](${docs(component)}) |`),
  ].join('\n');
  const reference = finder.map(([name, component]) => {
    const lines = [
      `### ${name}`, '', `- React: \`${component.react}\``,
      `- Use for: ${component.useFor}`, `- Docs: ${docs(component)}`,
    ];
    if (component.figmaNode) lines.push(`- Figma node: ${component.figmaNode}`);
    const props = Object.entries(component.props ?? {});
    if (props.length) lines.push('', 'Props:', ...props.map(formatProp));
    for (const [key, label] of [['usage', 'Usage'], ['accessibility', 'Accessibility']]) {
      if (component[key]) lines.push('', `${label}: ${typeof component[key] === 'string' ? component[key] : JSON.stringify(component[key])}`);
    }
    const parts = all.filter(([, part]) => part.subcomponentOf === name);
    if (parts.length) {
      lines.push('', 'Parts:');
      for (const [partName, part] of parts) {
        lines.push(`- ${partName}${part.react ? ` (\`${part.react}\`)` : ''}`);
        if (part.useFor) lines.push(`  ${part.useFor}`);
        lines.push(...Object.entries(part.props ?? {}).map(prop => '  ' + formatProp(prop)));
      }
    }
    return lines.join('\n');
  });
  return {
    'llms.txt': `${header.trimEnd()}\n\n## Component finder\n\n${table}\n\n## More information\n\n- [MonoSchemes UI agent skill](${skill})\n`,
    'llms-full.txt': `${header.trimEnd()}\n\n## Component reference\n\n${reference.join('\n\n')}\n`,
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const files = await renderLlms();
  await Promise.all(Object.entries(files).map(([name, content]) => writeFile(new URL(name, root), content)));
}
