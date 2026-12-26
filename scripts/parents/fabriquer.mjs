/**
 * Fabrique l'espace où Papa et Maman changent les textes, écrivent des messages et ajoutent des photos.
 * Usage : npm run parents:page   (Mac seulement, pour photographier les parties du site)
 * Tout est relu dans le site construit : l'espace reste juste quand le site change.
 */
import { createCipheriv, createHash, randomBytes } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { noms, pages, provisoires, taches, temoignagesAccueil } from '../../Pour les parents/contenu.mjs';
import { jeton } from './coffre.mjs';

const racine = fileURLToPath(new URL('../../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'plv-parents-'));
const site = join(temp, 'site'), images = join(temp, 'images');
mkdirSync(images);
execFileSync('npx', ['astro', 'build', '--outDir', site], { cwd: racine, stdio: ['ignore', 'ignore', 'inherit'] });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
const serveur = createServer((q, r) => {
  let f = join(site, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(site) || !existsSync(f)) return r.writeHead(404).end();
  const envoyer = (octets) => r.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' }).end(octets);
  // Les originaux font jusqu'à 3,5 Mo : trop lourds, ils manquaient sur les images des pages.
  if (/\.(webp|jpe?g|png)$/.test(f) && statSync(f).size > 200_000) sharp(f).resize(1400, 1400, { fit: 'inside', withoutEnlargement: true }).toBuffer().then(envoyer, () => envoyer(readFileSync(f)));
  else envoyer(readFileSync(f));
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const ici = (f) => fileURLToPath(new URL(f, import.meta.url));
await new Promise((ok, non) => spawn('swift', [ici('captures.swift'), ici('sections.js'), `http://127.0.0.1:${serveur.address().port}`, images, ...pages.map((p) => p.url)], { stdio: 'inherit' })
  .on('exit', (code) => (code ? non(new Error('Les images des pages ont échoué.')) : ok())));
serveur.close();

const court = (t) => createHash('sha256').update(t).digest('hex').slice(0, 10);
const enligne = (b) => 'data:image/webp;base64,' + b.toString('base64');
const publiques = join(racine, 'public/assets/images');
const sections = [], photos = {}, vus = new Set();
for (const s of JSON.parse(readFileSync(join(images, 'sections.json'), 'utf8'))) {
  const page = pages.find((p) => p.url === s.page);
  const premier = s.textes.find((t) => t.titre) ?? s.textes[0];
  if (!premier) continue;
  const tache = taches.find((t) => t.page === s.page && !t.faite && premier.t.startsWith(t.debut) && !vus.has(t));
  if (tache) vus.add(tache);
  // L'identité d'une partie vient de son titre : elle ne change pas si on déplace la partie.
  let id = court(s.page + '|' + premier.t);
  while (sections.some((x) => x.id === id)) id += 'b';
  const remplace = { ...provisoires[s.page], ...Object.entries(provisoires).find(([c]) => c === `${s.page}|${premier.t}`)?.[1] };
  const mesPhotos = [];
  const vues = s.photos.filter((p) => p.ratio); // les mêmes numéros que sur l'image (captures.swift)
  s.photos.forEach((p) => {
    const accueil = s.page === '/' && p.temoignage >= 0 ? temoignagesAccueil[p.temoignage] : null;
    const chemin = accueil?.chemin ?? remplace[p.chemin] ?? p.chemin;
    mesPhotos.push({ chemin, n: vues.length > 1 && !accueil ? vues.indexOf(p) + 1 : 0, vue: p.chemin, ratio: p.ratio, alt: p.alt, accueil });
  });
  for (const chemin of tache?.photos ?? []) if (!mesPhotos.some((p) => p.chemin === chemin)) mesPhotos.push({ chemin, n: 0, vue: chemin, ratio: 0, alt: '' });
  // Une galerie ne montre qu'une photo à la fois : les autres ont la même forme.
  const forme = mesPhotos.find((p) => p.ratio)?.ratio ?? 0;
  for (const p of mesPhotos) {
    const [titre, aide, voulu, brut] = noms[p.chemin] ?? [p.alt];
    const existe = existsSync(join(publiques, p.vue)), actuelle = existsSync(join(publiques, p.chemin));
    photos[p.chemin] ??= { titre: p.accueil?.titre ?? titre, aide: p.accueil?.aide ?? aide, brut,
      ratio: brut ? 0 : Math.round((p.ratio || forme) * 100) / 100,
      etat: actuelle ? (voulu ?? 'ok') : p.accueil || p.vue !== p.chemin || brut ? 'souhaitee' : 'manque',
      vue: existe ? enligne(await sharp(join(publiques, p.vue)).resize(320, 320, { fit: 'inside' }).webp({ quality: 55 }).toBuffer()) : '' };
  }
  const deja = new Set();
  sections.push({
    id, page: s.page, qui: tache?.qui ?? page.qui, titre: tache?.titre ?? (premier.t.length > 70 ? premier.t.slice(0, 67).trimEnd() + '…' : premier.t), ordre: tache ? taches.indexOf(tache) : -1,
    dit: tache?.dit, ajouts: tache?.ajouts ?? [], questions: tache?.questions ?? [], video: tache?.video,
    textes: s.textes.filter((x) => !deja.has(x.t) && deja.add(x.t)).map((x) => ({ k: court(s.page + '|' + x.t), t: x.t, titre: x.titre })),
    photos: mesPhotos.filter((p, i, l) => l.findIndex((q) => q.chemin === p.chemin) === i).map((p) => ({ c: p.chemin, n: p.n })),
    capture: enligne(await sharp(join(images, s.capture)).webp({ quality: 58 }).toBuffer()),
  });
}
const perdues = taches.filter((t) => !t.faite && !vus.has(t));
if (perdues.length) throw new Error('Ces parties ne sont plus sur le site, corrigez contenu.mjs :\n' + perdues.map((t) => `  ${t.page} « ${t.debut} »`).join('\n'));

const sortie = join(racine, 'Pour les parents');
mkdirSync(sortie, { recursive: true });
// Le dépôt est public, donc la page y est chiffrée. La clé reste dans « Pour les parents/Lien.json »
// (hors Git) et dans les liens envoyés, qui ne changent pas d'une fois à l'autre.
const fichierLien = join(sortie, 'Lien.json');
const { dossier, cle } = existsSync(fichierLien) ? JSON.parse(readFileSync(fichierLien, 'utf8'))
  : { dossier: `photos-et-textes-${randomBytes(4).toString('hex')}`, cle: randomBytes(32).toString('base64url') };
const lien = `https://www.partagelavie.org/${dossier}/#${cle}`;
writeFileSync(fichierLien, JSON.stringify({ lien, papa: `${lien}/papa`, maman: `${lien}/maman`, jeremie: `${lien}/jeremie`, dossier, cle }, null, 2) + '\n');
// Le serveur reconnaît la famille à cette empreinte. Elle ne permet pas de retrouver la clé.
writeFileSync(join(racine, 'api/_empreinte.js'), `// Écrit par npm run parents:page.\nexport default '${createHash('sha256').update(jeton(cle)).digest('hex')}';\n`);

const police = (poids, fichier) => `@font-face{font-family:"General Sans";font-weight:${poids};src:url(data:font/woff2;base64,${readFileSync(join(racine, 'public/fonts/general-sans', fichier)).toString('base64')}) format("woff2")}`;
const donnees = { pages, sections, photos };
const html = readFileSync(new URL('./page.html', import.meta.url), 'utf8')
  .replace('/*POLICES*/', () => police(400, 'GeneralSans-Regular-400.woff2') + police(600, 'GeneralSans-Semibold-600.woff2'))
  .replace('/*DONNEES*/null', () => JSON.stringify(donnees).replace(/</g, '\\u003c'));
rmSync(temp, { recursive: true });

const iv = randomBytes(12), chiffre = createCipheriv('aes-256-gcm', Buffer.from(cle, 'base64url'), iv);
const enLigne = join(racine, 'public', dossier);
mkdirSync(enLigne, { recursive: true });
writeFileSync(join(enLigne, 'page.bin'), Buffer.concat([iv, chiffre.update(html, 'utf8'), chiffre.final(), chiffre.getAuthTag()]));
writeFileSync(join(enLigne, 'index.html'), readFileSync(new URL('./chargeur.html', import.meta.url), 'utf8').replace('/*DOSSIER*/', `/${dossier}/`));
const compte = (q) => `${sections.filter((s) => s.qui === q && s.ordre >= 0).length} à faire en premier, ${sections.filter((s) => s.qui === q).length} parties`;
console.log(`Papa : ${compte('papa')}. Maman : ${compte('maman')}. ${sections.reduce((n, s) => n + s.textes.length, 0)} textes, ${Object.values(photos).filter((p) => p.etat !== 'ok').length} photos demandées. ${(html.length / 1e6).toFixed(1)} Mo`);
console.log(`Sur ce Mac : npm run dev, puis http://localhost:4321/${dossier}/index.html#<clé> (Lien.json)`);
console.log('En ligne après un git push. Liens : Pour les parents/Lien.json');
