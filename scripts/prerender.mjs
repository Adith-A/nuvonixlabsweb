// Runs after `vite build`. Writes each page's text into its HTML file, so the
// page shows right away, and still shows if its scripts are blocked or fail.
import { readFile, rm, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const dist = path.resolve(process.argv[2] ?? 'dist');
const tmp = path.resolve('node_modules/.prerender');

await build({
  configFile: false,
  logLevel: 'warn',
  base: '/__base__/',
  plugins: [react()],
  publicDir: false,
  build: { ssr: 'src/prerender.tsx', outDir: tmp, emptyOutDir: true },
});
const { pages } = await import(pathToFileURL(path.join(tmp, 'prerender.js')).href);

for (const [folder, html] of Object.entries(pages)) {
  const file = path.join(dist, folder, 'index.html');
  const page = await readFile(file, 'utf8');
  const root = /(<div id="root"[^>]*>)<\/div>/;
  if (!root.test(page)) throw new Error(`No empty #root in ${file}`);
  const body = html.replaceAll('/__base__/', folder ? '../' : './');
  // Every image it points to must exist in the real build.
  for (const [, asset] of body.matchAll(/src="([^"]+)"/g)) await access(path.join(dist, folder, asset));
  await writeFile(file, page.replace(root, (_, open) => `${open}${body}</div>`));
}
await rm(tmp, { recursive: true, force: true });
console.log(`Prerendered ${Object.keys(pages).length} pages`);
