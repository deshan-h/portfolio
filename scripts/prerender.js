import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, 'dist-ssr');

async function prerender() {
  await build({
    configFile: path.join(rootDir, 'vite.config.js'),
    mode: 'production',
    logLevel: 'silent',
    build: {
      ssr: path.join(rootDir, 'src', 'entry-server.jsx'),
      outDir: ssrOutDir,
      emptyOutDir: true
    }
  });

  const serverEntry = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
  const { render } = await import(serverEntry);
  const appHtml = render();

  const indexPath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(indexPath, 'utf-8');
  const renderedHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  fs.writeFileSync(indexPath, renderedHtml, 'utf-8');
  fs.rmSync(ssrOutDir, { recursive: true, force: true });

  console.log('Prerendered static HTML into dist/index.html');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
