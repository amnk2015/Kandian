import { readdir, readFile, mkdir, rename, rm } from 'node:fs/promises';
import { resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const destination = resolve(process.argv[2] || resolve(root, 'public/media'));
const origin = 'https://isuruekmi.lovable.app';

// Run in the exported project to keep a local copy of every media pointer.
for (const name of await readdir(resolve(root, 'src/assets'))) {
  if (!name.endsWith('.asset.json')) continue;
  const asset = JSON.parse(await readFile(resolve(root, 'src/assets', name), 'utf8'));
  if (!asset.url.startsWith('/__l5e/assets-v1/')) continue;
  const target = resolve(destination, `.${asset.url}`);
  if (!target.startsWith(`${destination}${sep}`)) throw new Error('Invalid asset path');
  await mkdir(dirname(target), { recursive: true });
  const temporary = `${target}.part`;
  const result = spawnSync('curl', ['--fail', '--location', '--silent', '--show-error', '--retry', '2', '--max-time', '120', '--output', temporary, `${origin}${asset.url}`], { stdio: 'inherit' });
  if (result.status !== 0) {
    await rm(temporary, { force: true });
    throw new Error(`Could not download ${name}. Check your internet connection and curl installation.`);
  }
  await rename(temporary, target);
  console.log(`Downloaded ${asset.original_filename}`);
}
console.log('Local media ready. Set VITE_WEDDING_ASSET_BASE_URL=/media in .env.local and restart the dev server.');