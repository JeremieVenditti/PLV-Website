/**
 * Fabrique la page que les parents ouvrent pour donner photos et textes.
 * Usage : npm run parents:page   (Mac seulement, pour les images des emplacements)
 * Les emplacements sont relus dans le site construit : la page reste juste quand le site change.
 */
import { createCipheriv, randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fichiersEnPlus, noms, pages, questions, temoignagesAccueil } from '../../Pour les parents/contenu.mjs';

const racine = fileURLToPath(new URL('../../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'plv-parents-'));
const site = join(temp, 'site'), images = join(temp, 'images');
mkdirSync(images);
execFileSync('npx', ['astro', 'build', '--outDir', site], { cwd: racine, stdio: ['ignore', 'ignore', 'inherit'] });

// Toute page qui contient une photo est prise, même si elle n'est pas encore nommée dans contenu.mjs.
const trouvees = readdirSync(site, { recursive: true }).filter((f) => f.endsWith('index.html') && !f.startsWith('travaux'))
  .filter((f) => readFileSync(join(site, f), 'utf8').includes('photo-fallback'))
  .map((f) => '/' + f.replace(/index\.html$/, ''));
const liste = [...pages.filter((p) => trouvees.includes(p.url)),
  ...trouvees.filter((u) => !pages.some((p) => p.url === u)).map((u) => ({ url: u, nom: readFileSync(join(site, u, 'index.html'), 'utf8').match(/<title>([^<|–]+)/)[1].trim() }))];

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
const serveur = createServer((q, r) => {
  let f = join(site, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(site) || !existsSync(f)) return r.writeHead(404).end();
  r.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' }).end(readFileSync(f));
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
await new Promise((ok, non) => spawn('swift', [join(racine, 'scripts/parents/captures.swift'), `http://127.0.0.1:${serveur.address().port}`, images, ...liste.map((p) => p.url)], { stdio: 'inherit' })
  .on('exit', (code) => (code ? non(new Error('Les images des emplacements ont échoué.')) : ok())));
serveur.close();

const nomPage = (url) => liste.find((p) => p.url === url).nom;
const places = new Map();
for (const e of JSON.parse(readFileSync(join(images, 'emplacements.json'), 'utf8'))) {
  const accueil = e.temoignage >= 0 ? temoignagesAccueil[e.temoignage] : null;
  const chemin = accueil?.chemin ?? e.chemin, page = nomPage(e.page);
  const deja = places.get(chemin);
  if (deja) { if (deja.page !== page) deja.aussi.add(page); continue; }
  const [titre, aide, voulu] = noms[chemin] ?? [e.alt];
  const existe = existsSync(join(racine, 'public/assets/images', chemin));
  places.set(chemin, { chemin, page, titre: accueil?.titre ?? titre, aide: accueil?.aide ?? aide, aussi: new Set(),
    ratio: Math.round(e.ratio * 100) / 100, etat: existe ? (voulu ?? 'ok') : accueil ? 'souhaitee' : 'manque',
    capture: 'data:image/jpeg;base64,' + readFileSync(join(images, e.capture)).toString('base64') });
}
const AUTRES = 'Logo et Twint';
const donnees = {
  pages: [...liste.map((p) => p.nom), AUTRES],
  places: [...[...places.values()].map((p) => ({ ...p, aussi: [...p.aussi].join(', ') })), ...fichiersEnPlus.map((f) => ({ ...f, page: AUTRES, etat: 'souhaitee' }))],
  questions,
};
const police = (poids, fichier) => `@font-face{font-family:"General Sans";font-weight:${poids};src:url(data:font/woff2;base64,${readFileSync(join(racine, 'public/fonts/general-sans', fichier)).toString('base64')}) format("woff2")}`;
const html = readFileSync(new URL('./page.html', import.meta.url), 'utf8')
  .replace('/*POLICES*/', () => police(400, 'GeneralSans-Regular-400.woff2') + police(600, 'GeneralSans-Semibold-600.woff2'))
  .replace('/*DONNEES*/null', () => JSON.stringify(donnees).replace(/</g, '\\u003c'));
const sortie = join(racine, 'Pour les parents');
mkdirSync(sortie, { recursive: true });
writeFileSync(join(sortie, 'Photos et textes PLV.html'), html);
rmSync(temp, { recursive: true });

// Version en ligne : le dépôt est public, donc la page y est chiffrée. La clé reste dans
// « Pour les parents/Lien.json » (hors Git) et dans le lien envoyé, qui ne change pas d'une fois à l'autre.
const fichierLien = join(sortie, 'Lien.json');
const { dossier, cle } = existsSync(fichierLien) ? JSON.parse(readFileSync(fichierLien, 'utf8'))
  : { dossier: `photos-et-textes-${randomBytes(4).toString('hex')}`, cle: randomBytes(32).toString('base64url') };
const lien = `https://www.partagelavie.org/${dossier}/#${cle}`;
writeFileSync(fichierLien, JSON.stringify({ lien, dossier, cle }, null, 2) + '\n');
const iv = randomBytes(12), chiffre = createCipheriv('aes-256-gcm', Buffer.from(cle, 'base64url'), iv);
const enLigne = join(racine, 'public', dossier);
mkdirSync(enLigne, { recursive: true });
writeFileSync(join(enLigne, 'page.bin'), Buffer.concat([iv, chiffre.update(html, 'utf8'), chiffre.final(), chiffre.getAuthTag()]));
writeFileSync(join(enLigne, 'index.html'), readFileSync(new URL('./chargeur.html', import.meta.url), 'utf8').replace('/*DOSSIER*/', `/${dossier}/`));
const compte = (e) => donnees.places.filter((p) => p.etat === e).length;
console.log(`${donnees.places.length} emplacements : ${compte('manque')} manquants, ${compte('souhaitee')} à améliorer, ${compte('ok')} en place. ${(html.length / 1e6).toFixed(1)} Mo`);
console.log('Page : Pour les parents/Photos et textes PLV.html');
console.log('En ligne après un git push. Lien : Pour les parents/Lien.json');
