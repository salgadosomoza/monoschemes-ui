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

await Promise.all([
  writeFile(new URL('sitemap.xml', output), sitemap),
  ...agentDocs.map(file => copyFile(new URL(`../${file}`, import.meta.url), new URL(file, output))),
  writeFile(index, html.replace(/<title>[^<]*<\/title>/, '<title>MonoSchemes — Monochrome design system for Figma and React</title>')),
]);
