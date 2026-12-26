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
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const source = join(dist, 'travaux', 'index.html');
const cheminApercu = 'apercu-famille-7f3k9';

// Conserver une copie complète et non indexée du site sous une adresse difficile
// à deviner. Tous les liens absolus sont préfixés afin que la navigation reste dans
// l'aperçu, sans jamais exposer les pages inachevées à leur URL publique normale.
// Page où les parents déposent photos et textes (npm run parents:page). Chiffrée, voir README.
const pagesParents = readdirSync(dist).filter((nom) => nom.startsWith('photos-et-textes-'));

const temporaire = mkdtempSync(join(tmpdir(), 'plv-apercu-'));
const copieComplete = join(temporaire, cheminApercu);
cpSync(dist, copieComplete, { recursive: true });
for (const nom of pagesParents) rmSync(join(copieComplete, nom), { recursive: true });

function adapterApercu(dossier) {
  for (const nom of readdirSync(dossier)) {
    const fichier = join(dossier, nom);
    if (statSync(fichier).isDirectory()) {
      adapterApercu(fichier);
      continue;
    }

    if (!/\.(?:html|css|js|xml)$/.test(nom)) continue;

    let contenu = readFileSync(fichier, 'utf8');
    contenu = contenu
      .replace(/((?:href|src|action)=["'])\/(?!\/)/g, `$1/${cheminApercu}/`)
      .replace(/([,\s])(\/(?:_astro|assets|fonts)\/)/g, `$1/${cheminApercu}$2`)
      .replace(/url\(\/(?!\/)/g, `url(/${cheminApercu}/`);

    if (nom.endsWith('.html')) {
      contenu = contenu.replace(
        '<head>',
        '<head><meta name="robots" content="noindex, nofollow">',
      );
    }

    writeFileSync(fichier, contenu);
  }
}

adapterApercu(copieComplete);

// Ce qui survit à l'élagage. Tout le reste (pages générées, sitemap…) est supprimé,
// donc une page ajoutée plus tard au site est masquée automatiquement.
// `assets/` (77 Mo de photos originales) est volontairement absent : la page d'attente
// n'utilise que les versions redimensionnées d'astro:assets, dans `_astro/`.
const garder = new Set([
  '_astro',
  'fonts',
  'favicon.svg',
  'index.html',
  '404.html',
  'robots.txt',
  cheminApercu,
  ...pagesParents,
]);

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

cpSync(copieComplete, join(dist, cheminApercu), { recursive: true });
rmSync(temporaire, { recursive: true, force: true });

writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');

console.log(`✓ ${supprimes.length} entrées supprimées de dist/ : ${supprimes.join(', ')}`);
console.log('✓ robots.txt : indexation désactivée');
console.log('→ dist/ ne contient plus que la page d’attente.');
console.log(`→ aperçu complet disponible sous /${cheminApercu}/.`);
