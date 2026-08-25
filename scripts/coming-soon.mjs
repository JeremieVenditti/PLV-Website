/**
 * Mode « site en construction ».
 *
 * Lancé après `astro build` (voir le script npm `build:travaux`), ce script réduit `dist/`
 * à la seule page d'attente :
 *   1. /travaux/ devient la page d'accueil ET la page 404 (Netlify comme Vercel servent
 *      404.html pour toute URL inconnue : les anciens liens indexés affichent donc la
 *      page d'attente au lieu d'une page inachevée) ;
 *   2. tout le reste de dist/ est supprimé, sauf les fichiers de la liste blanche ;
 *   3. robots.txt interdit l'indexation et sitemap.xml disparaît.
 *
 * Pour ouvrir le site : repasser la commande de build sur `npm run build` (netlify.toml
 * et vercel.json). Ce script n'est alors plus exécuté et rien d'autre n'est à modifier.
 */
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const source = join(dist, 'travaux', 'index.html');

// Ce qui survit à l'élagage. Tout le reste (pages générées, sitemap…) est supprimé,
// donc une page ajoutée plus tard au site est masquée automatiquement.
// `assets/` (77 Mo de photos originales) est volontairement absent : la page d'attente
// n'utilise que les versions redimensionnées d'astro:assets, dans `_astro/`.
const garder = new Set(['_astro', 'fonts', 'favicon.svg', 'index.html', '404.html', 'robots.txt']);

if (!existsSync(source)) {
  console.error(`✗ ${source} est introuvable : la page /travaux/ n'a pas été générée.`);
  process.exit(1);
}

cpSync(source, join(dist, 'index.html'));
cpSync(source, join(dist, '404.html'));
console.log('✓ /travaux/ copiée sur index.html et 404.html');

const supprimes = [];
for (const entree of readdirSync(dist)) {
  if (garder.has(entree)) continue;
  rmSync(join(dist, entree), { recursive: true, force: true });
  supprimes.push(entree);
}

writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');

console.log(`✓ ${supprimes.length} entrées supprimées de dist/ : ${supprimes.join(', ')}`);
console.log('✓ robots.txt : indexation désactivée');
console.log('→ dist/ ne contient plus que la page d’attente.');
