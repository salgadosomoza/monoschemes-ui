import { copyFile, readFile, writeFile } from 'node:fs/promises';

const output = new URL('../storybook-static/', import.meta.url);
const index = new URL('index.html', output);
const site = new URL('https://monoschemes.salgadosomoza.com/');
const [html, storyIndex] = await Promise.all([
  readFile(index, 'utf8'),
  readFile(new URL('index.json', output), 'utf8').then(JSON.parse),
]);
const docs = Object.values(storyIndex.entries)
  .filter(entry => entry.type === 'docs' && entry.title !== 'Start here')
  .map(({ id }) => new URL(`/?path=/docs/${encodeURIComponent(id)}`, site).href)
  .sort();
const agentDocs = ['llms.txt', 'llms-full.txt'];
const urls = [site.href, ...docs, ...agentDocs.map(file => new URL(file, site).href)];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

const manifestDir = new URL('manifests/', output);
const componentManifest = JSON.parse(await readFile(new URL('components.json', manifestDir), 'utf8'));
const docsFile = new URL('docs.json', manifestDir);
const docsManifest = await readFile(docsFile, 'utf8').then(JSON.parse).catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return { v: 0, docs: {} };
});
// Storybook 10.5 nests attached MDX in the component manifest.
const attachedDocs = Object.values(componentManifest.components).flatMap(component => Object.entries(component.docs ?? {}));
docsManifest.docs = { ...Object.fromEntries(attachedDocs), ...docsManifest.docs };

await Promise.all([
  writeFile(new URL('sitemap.xml', output), sitemap),
  writeFile(docsFile, JSON.stringify(docsManifest, null, 2) + '\n'),
  ...agentDocs.map(file => copyFile(new URL(`../${file}`, import.meta.url), new URL(file, output))),
  writeFile(index, html.replace(/<title>[^<]*<\/title>/, '<title>MonoSchemes — Monochrome design system for Figma and React</title>')),
]);
