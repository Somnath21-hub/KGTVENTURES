import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { publicPaths, renderRoute, siteOrigin } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const headMarker = '<title data-rh="true">KGT Ventures</title>';
const rootMarker = '<div id="root"></div>';
if (!template.includes(headMarker) || !template.includes(rootMarker)) {
  throw new Error('The prerender template is missing its head or root marker.');
}

const csp = '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'none\'">';
const destinations = [
  ...publicPaths.map((path) => [path, `dist${path === '/' ? '' : path}/index.html`]),
  ['/brands/upharly', 'dist/brands/upharly/index.html'],
  ['/404', 'dist/404.html'],
];

function entryAssets(id, files = new Set(), styles = new Set()) {
  const entry = manifest[id];
  if (!entry || files.has(entry.file)) return { files, styles };
  files.add(entry.file);
  for (const css of entry.css ?? []) styles.add(css);
  for (const imported of entry.imports ?? []) entryAssets(imported, files, styles);
  return { files, styles };
}

const appAssets = entryAssets('index.html');

function pageAssetLinks(moduleId) {
  if (!manifest[moduleId]) throw new Error(`Missing build manifest entry for ${moduleId}`);
  const { files, styles } = entryAssets(moduleId);
  return [
    ...[...files].filter((file) => !appAssets.files.has(file)).map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`),
    ...[...styles].filter((file) => !appAssets.styles.has(file)).map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
  ].join('\n');
}

await Promise.all(destinations.map(async ([path, filename]) => {
  const { head, html, route, moduleId } = await renderRoute(path);
  const document = template
    .replace(headMarker, () => `${csp}\n${head}`)
    .replace('</head>', () => `${pageAssetLinks(moduleId)}\n  </head>`)
    .replace(rootMarker, () => `<div id="root" data-route="${route}">${html}</div>`);
  await mkdir(dirname(filename), { recursive: true });
  await writeFile(filename, document);
}));

const robots = ['User-agent: *', 'Allow: /'];
if (siteOrigin) {
  robots.push(`Sitemap: ${siteOrigin}/sitemap.xml`);
  const urls = publicPaths.map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
await writeFile('dist/robots.txt', `${robots.join('\n')}\n`);
console.log(`Prerendered ${destinations.length} HTML pages.`);
