import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const temp = await mkdtemp(join(tmpdir(), 'monoschemes-smoke-'));

try {
  const packageJson = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
  const filename = `${packageJson.name.replace(/^@/, '').replace('/', '-')}-${packageJson.version}.tgz`;
  execFileSync('npm', ['pack', '--pack-destination', temp], { cwd: root, stdio: 'inherit' });
  const tarball = join(temp, filename);
  const packedFiles = execFileSync('tar', ['-tzf', tarball], { encoding: 'utf8' }).split('\n');
  if (!packedFiles.includes('package/llms-full.txt')) throw new Error('llms-full.txt is missing from the package');
  const app = join(temp, 'app');
  await mkdir(join(app, 'src'), { recursive: true });
  await writeFile(join(app, 'package.json'), JSON.stringify({
    name: 'monoschemes-package-smoke',
    private: true,
    type: 'module',
    scripts: { build: 'vite build' },
    devDependencies: {
      '@types/react': packageJson.devDependencies['@types/react'],
      typescript: packageJson.devDependencies.typescript,
    },
    dependencies: { '@monoschemes/ui': `file:${tarball}`, '@vitejs/plugin-react': '^6.3.0', vite: '^8.3.8', react: '^19.3.1', 'react-dom': '^19.3.1' },
  }, null, 2));
  await writeFile(join(app, 'index.html'), '<div id="root"></div><script type="module" src="/src/main.jsx"></script>');
  await writeFile(join(app, 'src/main.jsx'), `import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport { AgentThread, Button, Composer, FormInput, AppHeader, Container, Grid, GridItem, Prose, CookieBanner } from '@monoschemes/ui';\nimport '@monoschemes/ui/style.css';\nimport '@monoschemes/ui/dist/style.css';\ncreateRoot(document.getElementById('root')).render(<><AppHeader hasLogo={false} hasSiteTitle={false} hasTagline={false} hasNav={false} hasActions={false}/><FormInput label="Name"/><AgentThread><Composer/></AgentThread><Container><Grid><GridItem><Button label="Ready"/></GridItem></Grid><Prose><p>Article</p></Prose><CookieBanner message="Manage your preferences." onOpenPreferences={() => {}} onAcceptAll={() => {}} onRejectAll={() => {}}/></Container></>);`);
  await writeFile(join(app, 'vite.config.js'), `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nexport default defineConfig({ plugins: [react()] });`);
  execFileSync('npm', ['install', '--no-audit', '--no-fund'], { cwd: app, stdio: 'inherit' });
  await writeFile(join(app, 'types.mts'), [
    "import { themeScript, Button } from '@monoschemes/ui';",
    'console.log(themeScript, Button);',
    '',
  ].join('\n'));
  const patterns = await readFile(join(app, 'node_modules', packageJson.name, 'docs/agent-package/patterns.md'), 'utf8');
  const settings = patterns.split('## Settings\n')[1]?.split('\n## ')[0];
  const example = settings?.match(/```tsx\n([\s\S]*?)\n```/)?.[1];
  if (!example) throw new Error('Settings example is missing from patterns.md');
  await writeFile(join(app, 'Settings.tsx'), example);

  for (const [module, resolution] of [['nodenext', 'nodenext'], ['esnext', 'bundler']]) {
    console.log(`Checking packed declarations with moduleResolution=${resolution}.`);
    execFileSync(join(app, 'node_modules', '.bin', 'tsc'), [
      '--noEmit', '--strict', '--target', 'es2020', '--module', module, '--moduleResolution', resolution,
      '--skipLibCheck', '--jsx', 'react-jsx', 'types.mts', 'Settings.tsx',
    ], { cwd: app, stdio: 'inherit' });
  }
  execFileSync('npm', ['run', 'build'], { cwd: app, stdio: 'inherit' });
  const template = join(temp, 'template');
  await cp(join(root, 'templates/vite-prototype/src'), join(template, 'src'), { recursive: true });
  execFileSync('npm', ['exec', '--offline', '--', 'monoschemes', 'check', join(template, 'src')], { cwd: app, stdio: 'inherit' });
  console.log(`Package smoke test passed for ${filename}.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
