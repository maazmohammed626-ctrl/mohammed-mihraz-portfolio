import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const previewPath = join(root, 'preview.html');
const distIndexPath = join(root, 'dist', 'index.html');

mkdirSync(join(root, 'dist'), { recursive: true });

let html = readFileSync(previewPath, 'utf8');
html = html.replaceAll('href="dist/', 'href="');
html = html.replaceAll('src="dist/', 'src="');
html = html.replaceAll('content="dist/', 'content="');

writeFileSync(distIndexPath, html);
copyFileSync(join(root, 'public', 'favicon.svg'), join(root, 'dist', 'favicon.svg'));
copyFileSync(join(root, 'public', 'og-image.svg'), join(root, 'dist', 'og-image.svg'));
