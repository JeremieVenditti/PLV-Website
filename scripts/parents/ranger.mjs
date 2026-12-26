/**
 * Range dans le site le fichier renvoyé par les parents.
 * Usage : npm run parents:ranger -- "chemin/du/fichier.zip"
 * Les photos remplacées sont gardées dans assets/images-source/ ; les réponses vont dans « Pour les parents ».
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const zip = process.argv[2];
if (!zip || !existsSync(zip)) { console.error('Donnez le fichier : npm run parents:ranger -- "fichier.zip"'); process.exit(1); }
const racine = fileURLToPath(new URL('../../', import.meta.url));
const images = join(racine, 'public/assets/images');
const quand = new Date().toISOString().slice(0, 16).replace(/[T:]/g, '-');
const temp = mkdtempSync(join(tmpdir(), 'plv-ranger-'));
execFileSync('unzip', ['-q', zip, '-d', temp]);
const infos = JSON.parse(readFileSync(join(temp, 'reponses.json'), 'utf8'));
const dossier = join(racine, 'Pour les parents', `Reçu ${quand}`);
mkdirSync(dossier, { recursive: true });

const photos = existsSync(join(temp, 'photos')) ? readdirSync(join(temp, 'photos'), { recursive: true }).filter((f) => extname(f)) : [];
let echecs = 0;
for (const f of photos) {
  const chemin = f.slice(0, -extname(f).length) + '.webp';
  // Seulement les emplacements que la page connaît, jamais un autre endroit du disque.
  if (!/^[a-z0-9-]+(\/[a-z0-9-]+)+\.webp$/.test(chemin) || !infos.places[chemin]) { console.log(`IGNORÉ    ${f}`); echecs++; continue; }
  try {
    let source = join(temp, 'photos', f);
    if (/\.hei[cf]$/i.test(f)) { execFileSync('sips', ['-s', 'format', 'jpeg', source, '--out', source + '.jpg'], { stdio: 'ignore' }); source += '.jpg'; }
    const { ratio, cadrage } = infos.places[chemin];
    let { data, info } = await sharp(source).rotate().toBuffer({ resolveWithObject: true });
    if (cadrage !== undefined && ratio) {
      const l = Math.min(info.width, Math.round(info.height * ratio)), h = Math.min(info.height, Math.round(info.width / ratio));
      data = await sharp(data).extract({ left: Math.round((info.width - l) * cadrage / 100), top: Math.round((info.height - h) * cadrage / 100), width: l, height: h }).toBuffer();
    }
    const max = chemin.startsWith('hero/') ? 2400 : 1800;
    const pret = await sharp(data).resize(max, max, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const cible = join(images, chemin), existait = existsSync(cible);
    if (existait) { const garde = join(racine, 'assets/images-source', `remplacées ${quand}`, chemin); mkdirSync(dirname(garde), { recursive: true }); copyFileSync(cible, garde); }
    mkdirSync(dirname(cible), { recursive: true });
    writeFileSync(cible, pret);
    console.log(`${existait ? 'REMPLACÉE' : 'AJOUTÉE  '} ${chemin} (${Math.round(pret.length / 1000)} Ko)`);
  } catch (e) { console.log(`ÉCHEC     ${f} : ${e.message}`); echecs++; }
}
for (const d of ['vrac', 'a-part']) if (existsSync(join(temp, d))) { cpSync(join(temp, d), join(dossier, d), { recursive: true }); console.log(`À TRIER   ${readdirSync(join(temp, d)).length} fichier(s) dans « ${basename(dossier)}/${d} »`); }

const valeurs = Object.entries(infos.places);
const lignes = [`# Réponses des parents, ${infos.date.slice(0, 10)}`, '', `Accord des personnes sur les photos : ${infos.accord ? 'oui' : 'non confirmé'}`, '', '## Textes et questions', '',
  ...infos.reponses.flatMap((r) => [`### ${r.question}`, '', [r.ok && 'Le texte est bon, ne rien changer.', r.choix, r.texte].filter(Boolean).join('\n\n'), '']),
  '## Remarques sur les photos', '', ...valeurs.filter(([, p]) => p.note).map(([c, p]) => `- ${p.titre} (${c}) : ${p.note}`), '',
  '## Photos qu’ils n’ont pas', '', ...valeurs.filter(([, p]) => p.sans).map(([c, p]) => `- ${p.titre} (${c})`)];
writeFileSync(join(dossier, 'Réponses.md'), lignes.join('\n') + '\n');
rmSync(temp, { recursive: true });
console.log(`${infos.reponses.length} réponse(s) dans « Pour les parents/${basename(dossier)}/Réponses.md »`);
if (echecs) { console.log(`${echecs} fichier(s) non rangé(s), voir ci-dessus.`); process.exitCode = 1; }
