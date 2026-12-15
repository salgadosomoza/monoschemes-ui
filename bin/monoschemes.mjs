#!/usr/bin/env node
import { parse } from '@babel/parser';
import { realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const omittedDirectories = new Set(['node_modules', 'dist', 'build', '.git']);
const extensions = new Set(['.tsx', '.jsx', '.ts', '.css']);
const token = /(--[\w-]+)\s*:/g;
const rawColor = /#[\da-f]{3}(?:[\da-f]{3})?(?![\w-])|\b(?:rgb|rgba|hsl|hsla)\s*\(|(?<![\w-])(?:white|black)(?![\w-])/i;

async function* sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    const file = join(directory, entry.name);
    if (entry.isDirectory() && !omittedDirectories.has(entry.name)) yield* sourceFiles(file);
    if (entry.isFile() && extensions.has(extname(file))) yield file;
  }
}

function withoutBlockComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, match => match.replace(/[^\n]/g, ' '));
}

const overlayTags = new Set(['Modal', 'Drawer', 'ConfirmDialog', 'Popover']);
const functionTypes = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression']);

function staticJsxValue(attribute) {
  const value = attribute?.value;
  const literal = value?.type === 'JSXExpressionContainer' ? value.expression : value;
  return literal?.type === 'StringLiteral' ? literal.value : undefined;
}

function checkPrimaryActions(file, code, report) {
  let ast;
  try {
    ast = parse(code, {
      sourceType: 'unambiguous',
      plugins: extname(file) === '.tsx' ? ['jsx', 'typescript', 'decorators-legacy'] : ['jsx'],
    });
  } catch (error) {
    // The other source checks still run on incomplete JSX.
    if (!(error instanceof SyntaxError)) throw error;
    return;
  }

  function visit(node, view, parent) {
    if (!node?.type) return;
    if (functionTypes.has(node.type) && (
      node.id || parent?.type === 'VariableDeclarator' || parent?.type === 'ExportDefaultDeclaration'
    )) view = [];

    if (node.type === 'JSXElement') {
      const opening = node.openingElement;
      const name = opening.name.name;
      if (name === 'Button') {
        const prop = key => opening.attributes.find(attribute => attribute.name?.name === key);
        const variant = prop('variant');
        if (!variant || staticJsxValue(variant) === 'primary') {
          const content = node.children.filter(child => child.type === 'JSXText').map(child => child.value).join(' ').trim();
          const label = staticJsxValue(prop('label')) ?? staticJsxValue(prop('aria-label')) ?? (content || 'Button');
          view.push(`"${label}" (line ${opening.loc.start.line})`);
          if (view.length === 2) {
            report(opening.start, 'warning', 'primary-count', `Use one primary action per view. Found ${view[0]} and ${view[1]}.`);
          }
        }
      }

      // Props such as a Popover trigger belong to the parent view.
      for (const attribute of opening.attributes) visit(attribute, view, opening);
      const childView = overlayTags.has(name) ? [] : view;
      for (const child of node.children) visit(child, childView, node);
      return;
    }

    for (const value of Object.values(node)) {
      if (Array.isArray(value)) {
        for (const child of value) visit(child, view, node);
      } else if (value?.type) {
        visit(value, view, node);
      }
    }
  }

  visit(ast, []);
}

export function inspectSources(files, stylesheet) {
  const tokens = new Set([...withoutBlockComments(stylesheet).matchAll(token)].map(match => match[1]));
  for (const { source } of files) {
    for (const match of withoutBlockComments(source).matchAll(token)) tokens.add(match[1]);
  }

  return files.flatMap(({ file, source }) => {
    const code = withoutBlockComments(source);
    const diagnostics = [];
    function report(index, level, id, message) {
      const line = code.slice(0, index).split('\n').length;
      diagnostics.push({ file, line, level, id, message });
    }

    for (const match of code.matchAll(/\bvar\(\s*(--[\w-]+)/g)) {
      if (!tokens.has(match[1])) report(match.index, 'error', 'unknown-token', `Unknown token ${match[1]}.`);
    }

    const css = extname(file) === '.css';
    const styles = css ? [{ 0: code, index: 0 }] : code.matchAll(/\bstyle\s*=\s*\{\s*\{([\s\S]*?)\}\s*\}/g);
    for (const style of styles) {
      const content = css ? style[0] : style[1];
      const offset = css ? 0 : style.index + style[0].indexOf(content);
      const declarations = css
        ? /(?:^|[;{])\s*[\w-]+\s*:\s*([^;}]+)/g
        : /\b[\w]+\s*:\s*("[^"]*"|'[^']*'|`[^`]*`|[^,}\n]+)/g;
      for (const match of content.matchAll(declarations)) {
        const color = rawColor.exec(match[1]);
        if (color) report(offset + match.index + match[0].lastIndexOf(match[1]) + color.index, 'error', 'raw-color', 'Use a semantic color token.');
      }

      for (const match of content.matchAll(/\bborder(?:-radius|Radius)\s*:\s*([^;,}\n]+)/g)) {
        const value = match[1].trim().replace(/^['"`]|['"`]$/g, '').trim();
        if (!/^(?:0|var\(--radius-[\w-]+\))$/.test(value)) {
          report(offset + match.index, 'warning', 'radius', 'Use 0 or a radius token.');
        }
      }
    }

    if (/\.[jt]sx$/.test(file)) {
      const openTags = [];
      const tags = /<(\/?)([\w.:-]+)(?=[\s/>])((?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^"'{}<>])*)>/g;
      for (const match of code.matchAll(tags)) {
        const [, closing, name, attributes] = match;
        if (closing) {
          const index = openTags.findLastIndex(tag => tag.name === name);
          if (index >= 0) openTags.length = index;
          continue;
        }
        // Strip string and expression contents before looking for attribute names.
        const names = attributes.replace(/=\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\{(?:[^{}]|\{[^{}]*\})*\})/g, '=');
        const hasLabel = /(?:^|\s)label\s*=/.test(names);
        const field = /^(?:Form[A-Z]\w*|Rating\w*Input)$/.test(name) && name !== 'FormField';
        if (field && !hasLabel) {
          report(match.index, 'error', 'field-label', `Give ${name} a label.`);
        }
        if ((name === 'ButtonIcon' || (name === 'Button' && /(?:^|\s)iconOnly(?=\s|=|\/|$)/.test(names)))
            && !hasLabel && !/(?:^|\s)aria-label\s*=/.test(names)) {
          report(match.index, 'error', 'icon-button-label', 'Give the icon button an accessible name.');
        }
        const inverse = /\bdata-theme\s*=\s*\{?\s*(['"])inverse\1/.test(attributes);
        if (inverse && openTags.some(tag => tag.inverse)) {
          report(match.index, 'warning', 'nested-inverse', 'Keep inverse regions as siblings.');
        }
        if (!attributes.trimEnd().endsWith('/')) openTags.push({ name, inverse });
      }
      checkPrimaryActions(file, source, report);
    }
    return diagnostics.sort((a, b) => a.line - b.line || a.id.localeCompare(b.id, 'en'));
  });
}

async function main(args) {
  const directories = args.slice(1).filter(arg => !arg.startsWith('-'));
  if (args[0] !== 'check' || directories.length > 1 || args.slice(1).some(arg => arg.startsWith('-') && arg !== '--json')) {
    throw new Error('Usage: monoschemes check [directory] [--json]');
  }
  const stylesheet = await readFile(require.resolve('@monoschemes/ui/dist/style.css'), 'utf8');
  const files = [];
  for await (const path of sourceFiles(resolve(directories[0] ?? 'src'))) {
    files.push({ file: relative(process.cwd(), path), source: await readFile(path, 'utf8') });
  }
  const diagnostics = inspectSources(files, stylesheet);
  const errors = diagnostics.filter(item => item.level === 'error').length;
  if (args.includes('--json')) {
    console.log(JSON.stringify(diagnostics, null, 2));
  } else {
    for (const { file, line, level, id, message } of diagnostics) {
      console.log(`${file}:${line}  ${level}  ${id}  ${message}`);
    }
    console.log(`${files.length} files checked, ${errors} errors, ${diagnostics.length - errors} warnings.`);
    if (!errors) console.log('Types are not checked here; run your TypeScript build as well.');
  }
  process.exitCode = Number(errors > 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  main(process.argv.slice(2)).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
