/**
 * Va chercher ce que les parents ont mis dans leur espace et le range ici.
 *   npm run parents:recevoir                      ce qui est en ligne
 *   npm run parents:recevoir -- "fichier.zip"     un zip téléchargé depuis l'espace (ou son dossier)
 *   npm run parents:recevoir -- --essai           les essais faits sur ce Mac
 *   … --vers <dossier>                            écrire ailleurs que dans le site (pour tester)
 * Seul ce qui est nouveau depuis la dernière fois est traité. Les photos vont à leur place, les
 * anciennes sont gardées dans assets/images-source/. Les textes ne sont pas changés tout seuls :
 * ils sont dans « Pour les parents/Reçu <date>/Réponses.md », avec l'ancien et le nouveau.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { jeton, ouvrir } from './coffre.mjs';

const racine = fileURLToPath(new URL('../../', import.meta.url));
const options = process.argv.slice(2), iVers = options.indexOf('--vers');
const vers = iVers < 0 ? racine : resolve(options.splice(iVers, 2)[1]);
const essai = options.includes('--essai'), zip = options.find((o) => !o.startsWith('--'));
if (essai && vers === racine) { console.error('Un essai ne va pas dans le site : ajoutez --vers <dossier>.'); process.exit(1); }
const { dossier: adresse, cle } = JSON.parse(readFileSync(join(racine, 'Pour les parents/Lien.json'), 'utf8'));
const temp = mkdtempSync(join(tmpdir(), 'plv-recevoir-'));
process.on('exit', () => rmSync(temp, { recursive: true, force: true }));

/* ---- D'où ça vient ---- */
async function source() {
  if (zip) {
    if (!existsSync(zip)) throw new Error(`Fichier introuvable : ${zip}`);
    let d = zip;
    if (!statSync(zip).isDirectory()) { execFileSync('unzip', ['-q', zip, '-d', temp]); d = temp; }
    if (!existsSync(join(d, 'espace.json'))) throw new Error('Ce zip ne vient pas de l’espace (pas de fichier espace.json).');
    return { docs: [JSON.parse(readFileSync(join(d, 'espace.json'), 'utf8')).x], fichier: async (v) => {
      const f = join(d, 'fichiers', v.id);
      if (!/^[a-z0-9-]{8,60}$/.test(v.id) || !existsSync(f)) throw new Error('pas dans ce zip, il vient d’un autre appareil');
      return readFileSync(f);
    } };
  }
  let liste, lire;
  if (essai) {
    const d = join(racine, 'Pour les parents/essai');
    liste = ['doc', 'fichier'].flatMap((s) => (existsSync(join(d, s)) ? readdirSync(join(d, s)).map((f) => `${s}/${f}`) : []));
    lire = async (nom) => readFileSync(join(d, nom));
  } else {
    const demander = async (nom) => {
      const r = await fetch('https://www.partagelavie.org/api/espace' + (nom ? '?nom=' + encodeURIComponent(nom) : ''), { headers: { 'x-plv': jeton(cle) } });
      if (!r.ok) throw new Error(r.status === 503 ? 'Le rangement en ligne n’est pas encore créé.' : `L’espace en ligne répond ${r.status}.`);
      return r;
    };
    liste = (await (await demander()).json()).map((d) => d.nom);
    lire = async (nom) => Buffer.from(await (await demander(nom)).arrayBuffer());
  }
  const docs = [], la = new Set(liste);
  for (const nom of liste) if (nom.startsWith('doc/')) docs.push(JSON.parse(ouvrir(cle, await lire(nom)).toString()).x);
  return { docs, fichier: async (v) => {
    const noms = Array.from({ length: v.morceaux }, (_, i) => `fichier/${v.id}-${i}`);
    if (!noms.length || noms.some((n) => !la.has(n))) throw new Error('pas encore entièrement envoyé, relancez plus tard');
    const parts = []; for (const n of noms) parts.push(ouvrir(cle, await lire(n)));
    return Buffer.concat(parts);
  } };
}

const { docs, fichier } = await source().catch((e) => { console.error(e.message); process.exit(1); });
const tout = {};
for (const x of docs) for (const [k, e] of Object.entries(x)) if (!tout[k] || e.t > tout[k].t) tout[k] = e;

/* ---- Ce que la page connaît : les parties, les photos et leur forme ---- */
const html = ouvrir(cle, readFileSync(join(racine, 'public', adresse, 'page.bin'))).toString();
const { sections, photos, pages } = JSON.parse(html.match(/const DONNEES = (.*);\n/)[1]);
const partie = (id) => { const s = sections.find((x) => x.id === id); return s ? `${pages.find((p) => p.url === s.page)?.nom ?? s.page}, « ${s.titre} »` : id === 'general' || id === 'partout' ? 'Tout le site' : `Partie qui n’est plus sur le site (${id})`; };
const NOMS = { papa: 'Papa', maman: 'Maman', jeremie: 'Jérémie' };

const fichierDeja = join(vers, 'Pour les parents/Déjà reçu.json');
const deja = existsSync(fichierDeja) ? JSON.parse(readFileSync(fichierDeja, 'utf8')) : {};
const nouveaux = Object.entries(tout).filter(([k, e]) => e.t > (deja[k] ?? 0) && (e.v != null || deja[k])).sort((a, b) => a[1].t - b[1].t);
if (!nouveaux.length) { console.log('Rien de nouveau.'); process.exit(0); }

const d = new Date(), deux = (n) => String(n).padStart(2, '0');
const quand = `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())} ${deux(d.getHours())}h${deux(d.getMinutes())}`;
const recu = join(vers, 'Pour les parents', `Reçu ${quand}`);
mkdirSync(recu, { recursive: true });

const rapport = {}, ajouter = (titre, ...lignes) => (rapport[titre] ??= []).push(...lignes, '');
const cite = (t) => String(t).split('\n').map((l) => '> ' + l).join('\n');
let echecs = 0;

async function image(v, ratio, cadrage) {
  let b = await fichier(v);
  if (/^hei[cf]$/.test(v.ext)) {
    const f = join(temp, 'photo.' + v.ext); writeFileSync(f, b);
    execFileSync('sips', ['-s', 'format', 'jpeg', f, '--out', f + '.jpg'], { stdio: 'ignore' }); b = readFileSync(f + '.jpg');
  }
  const { data, info } = await sharp(b).rotate().toBuffer({ resolveWithObject: true });
  if (cadrage == null || !ratio) return data;
  const l = Math.min(info.width, Math.round(info.height * ratio)), h = Math.min(info.height, Math.round(info.width / ratio));
  return sharp(data).extract({ left: Math.round((info.width - l) * cadrage / 100), top: Math.round((info.height - h) * cadrage / 100), width: l, height: h }).toBuffer();
}
async function placer(chemin, v) {
  // Seulement les emplacements que la page connaît, jamais un autre endroit du disque.
  if (!/^[a-z0-9-]+(\/[a-z0-9-]+)+\.webp$/.test(chemin) || !photos[chemin]) throw new Error('emplacement inconnu');
  const max = chemin.startsWith('hero/') ? 2400 : 1800;
  const pret = await sharp(await image(v, photos[chemin].ratio, tout['cadrage:' + chemin]?.v)).resize(max, max, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  const cible = join(vers, 'public/assets/images', chemin), existait = existsSync(cible);
  if (existait) { const garde = join(vers, 'assets/images-source', `remplacées ${quand}`, chemin); mkdirSync(dirname(garde), { recursive: true }); copyFileSync(cible, garde); }
  mkdirSync(dirname(cible), { recursive: true }); writeFileSync(cible, pret);
  return existait ? 'remplacée' : 'ajoutée';
}
async function garder(sous, v) {
  if (!/^[a-z0-9-]{8,60}$/.test(v.id) || !/^[a-z0-9]{2,5}$/.test(v.ext)) throw new Error('nom refusé');
  const f = join(recu, sous, `${v.id.slice(0, 8)}.${v.ext}`); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, await fichier(v));
  return relative(recu, f);
}

const faites = new Set();
for (const [k, { v, q }] of nouveaux) {
  const [sorte, ...suite] = k.split(':'), id = suite[0], qui = NOMS[q] ?? '?';
  try {
    if (sorte === 'texte') {
      const s = sections.find((x) => x.textes.some((t) => t.k === id)), avant = v?.avant ?? s?.textes.find((t) => t.k === id)?.t;
      ajouter('Textes à changer', `### ${s ? partie(s.id) : 'Texte qui n’est plus sur le site'} (${qui})`, '', ...(v ? ['Avant :', '', cite(avant ?? '?'), '', 'Après :', '', cite(v.texte)] : ['Changement annulé, remettre :', '', cite(avant ?? '?')]));
    } else if (sorte === 'photo' || sorte === 'cadrage') {
      const chemin = suite.join(':'), p = tout['photo:' + chemin]?.v;
      if (chemin.startsWith('ajout/')) {
        // La photo d'un ajout déjà reçu, arrivée ou changée après lui. Sinon elle part avec l'ajout.
        const ajout = Object.keys(tout).find((c) => c.startsWith('ajout:') && c.endsWith(':' + chemin.slice(6)));
        if (p && ajout && tout[ajout].v && !nouveaux.some(([c]) => c === ajout)) ajouter('Ajouts', `### ${partie(ajout.split(':')[1])} (${qui})`, '', `- nouvelle photo pour « ${tout[ajout].v.nom ?? 'un ajout'} » : ${await garder('ajouts', p)}`);
      }
      if (chemin.startsWith('ajout/') || faites.has(chemin)) { deja[k] = tout[k].t; continue; }
      if (p) { const fait = await placer(chemin, p); faites.add(chemin); ajouter('Photos', `- ${photos[chemin].titre} : ${fait} (${chemin}, ${qui})`); }
      else if (sorte === 'photo') ajouter('Photos', `- ${chemin} : ${qui} a enlevé sa photo. L’ancienne est dans assets/images-source/.`);
    } else if (sorte === 'vrac') { if (v) ajouter('Photos à trier', `- ${partie(id)} : ${await garder('à trier', v)} (${v.nom}, ${qui})`); }
    else if (sorte === 'ajout') {
      const { type, ne, accord, ...champs } = v ?? {}, p = tout[`photo:ajout/${suite[1]}`]?.v;
      ajouter('Ajouts', `### ${partie(id)} (${qui})`, '', ...(v ? [`Type : ${type}`, ...Object.entries(champs).filter(([, x]) => x).map(([c, x]) => `- ${c} : ${x}`), `- accord de la personne : ${accord ? 'oui' : 'non confirmé, ne pas publier'}`, ...(p ? [`- photo : ${await garder('ajouts', p)}`] : [])] : ['Ajout enlevé.']));
    } else if (sorte === 'video') ajouter('Vidéos', `- ${id} : ${v ? await garder('vidéos', v) : 'enlevée'} (${qui})`);
    else if (sorte === 'lienvideo') ajouter('Vidéos', `- ${id} : ${v ?? 'lien enlevé'} (${qui})`);
    else if (sorte === 'msg') { if (v) ajouter('Messages', `### ${partie(id)} (${qui})`, '', cite(v.texte)); }
    else if (sorte === 'rep') ajouter('Réponses', `### ${v?.question ?? id} (${qui})`, '', v ? [v.choix, v.texte].filter(Boolean).join('\n\n') : 'Réponse enlevée.');
    else if (sorte === 'note') ajouter('Remarques sur les photos', `- ${photos[id]?.titre ?? id} (${id}, ${qui}) : ${v ?? 'remarque enlevée'}`);
    else if (sorte === 'sans') ajouter('Photos qu’ils n’ont pas', `- ${photos[id]?.titre ?? id} (${id}, ${qui})${v ? '' : ' : finalement si'}`);
    else if (sorte === 'accord') ajouter('Accord des personnes sur les photos', `- ${qui} : ${v ? 'oui' : 'non confirmé'}`);
    else if (sorte === 'ok') { if (v) ajouter('Parties terminées', `- ${partie(id)} (${qui})`); }
    else ajouter('Autre', `- ${k} : ${JSON.stringify(v)}`);
    deja[k] = tout[k].t;
  } catch (e) { echecs++; ajouter('Pas encore rangé', `- ${k} (${v?.nom ?? ''}, ${qui}) : ${e.message}`); }
}
const ordre = ['Pas encore rangé', 'Messages', 'Textes à changer', 'Réponses', 'Ajouts', 'Photos', 'Photos à trier', 'Vidéos', 'Remarques sur les photos', 'Photos qu’ils n’ont pas', 'Accord des personnes sur les photos', 'Autre', 'Parties terminées'].filter((t) => rapport[t]);
writeFileSync(join(recu, 'Réponses.md'), `# Reçu des parents, ${quand}\n\n` + ordre.map((t) => `## ${t}\n\n${rapport[t].join('\n')}`).join('\n').replace(/^(- .*)\n\n(?=- )/gm, '$1\n'));
writeFileSync(fichierDeja, JSON.stringify(deja, null, 1) + '\n');
console.log(`${nouveaux.length} nouveauté(s), ${faites.size} photo(s) placée(s). Tout est dans « ${relative(vers, recu)}/Réponses.md »`);
if (echecs) { console.log(`${echecs} élément(s) pas encore rangé(s), voir le début du fichier. Ils seront repris la prochaine fois.`); process.exitCode = 1; }
