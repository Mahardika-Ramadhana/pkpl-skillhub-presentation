// bundles src/ into assets/js/deck.js as a classic script, so index.html also opens from file://
import { build, context } from 'esbuild';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const watch = process.argv.includes('--watch');

function genIcons() {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  const names = [...new Set([...html.matchAll(/data-icon="([a-z0-9-]+)"/g)].map((m) => m[1]))];
  const map = {};
  for (const n of names) {
    const file = join(root, 'node_modules/lucide-static/icons', `${n}.svg`);
    if (!existsSync(file)) throw new Error(`unknown lucide icon ${n}`);
    map[n] = readFileSync(file, 'utf8').replace(/<!--.*?-->/s, '').replace(/\s+/g, ' ').trim();
  }
  writeFileSync(join(root, 'src/icons.gen.js'), `export default ${JSON.stringify(map, null, 1)};\n`);
  console.log(`icons ${names.length}`);
}

const options = {
  entryPoints: [join(root, 'src/main.js')],
  bundle: true,
  format: 'iife',
  minify: !watch,
  target: 'es2020',
  outfile: join(root, 'assets/js/deck.js'),
  legalComments: 'none',
  logLevel: 'info',
};

genIcons();
if (watch) {
  const ctx = await context(options);
  await ctx.watch();
} else {
  await build(options);
}
