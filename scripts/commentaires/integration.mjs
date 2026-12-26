/**
 * Commentaires posés directement sur les pages, seulement avec `npm run dev`.
 * Rien de ceci n'entre dans le site construit. Les notes vont dans « Pour les parents/Commentaires.json » (hors Git).
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const fichier = fileURLToPath(new URL('../../Pour les parents/Commentaires.json', import.meta.url));
const lire = () => (existsSync(fichier) ? JSON.parse(readFileSync(fichier, 'utf8')) : []);
const ecrire = (liste) => {
  mkdirSync(dirname(fichier), { recursive: true });
  writeFileSync(fichier + '.tmp', JSON.stringify(liste, null, 2) + '\n');
  renameSync(fichier + '.tmp', fichier);
};

export default () => ({
  name: 'commentaires',
  hooks: {
    'astro:config:setup': ({ command, injectScript }) => {
      if (command === 'dev') injectScript('page', `import ${JSON.stringify(fileURLToPath(new URL('./client.js', import.meta.url)))};`);
    },
    'astro:server:setup': ({ server }) => {
      server.middlewares.use('/__commentaires', (q, r) => {
        const repondre = (code, corps) => { r.statusCode = code; r.setHeader('content-type', 'application/json'); r.end(JSON.stringify(corps)); };
        if (q.method === 'GET') return repondre(200, lire());
        if (q.method !== 'POST' || !/^application\/json/.test(q.headers['content-type'] ?? '')) return repondre(400, {});
        let texte = '';
        q.setEncoding('utf8').on('data', (d) => { texte += d; }).on('end', () => {
          try {
            const { op, c } = JSON.parse(texte);
            const reste = lire(), i = reste.findIndex((x) => x.id === c.id);
            if (op === 'delete') { if (i >= 0) reste.splice(i, 1); }
            else if (i >= 0) reste[i] = { ...reste[i], ...c };
            else reste.push({ ...c, n: Math.max(0, ...reste.map((x) => x.n)) + 1, date: new Date().toISOString() });
            ecrire(reste);
            repondre(200, reste);
          } catch (e) { repondre(500, { erreur: e.message }); }
        });
      });
    },
  },
});
