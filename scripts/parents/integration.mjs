/** L'espace des parents pendant `npm run dev` : mêmes réponses qu'en ligne, rangées dans « Pour les parents/essai/ ». */
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { repondre } from './serveur.mjs';

const dossier = fileURLToPath(new URL('../../Pour les parents/essai/', import.meta.url));
const rangement = {
  liste: () => (existsSync(dossier) ? readdirSync(dossier, { recursive: true }).filter((f) => statSync(join(dossier, f)).isFile() && !f.endsWith('.tmp'))
    .map((f) => ({ nom: f, taille: statSync(join(dossier, f)).size, quand: Math.round(statSync(join(dossier, f)).mtimeMs) })) : []),
  lire: (nom) => (existsSync(join(dossier, nom)) ? readFileSync(join(dossier, nom)) : null),
  ecrire(nom, corps) { const f = join(dossier, nom); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f + '.tmp', corps); renameSync(f + '.tmp', f); },
};

export default () => ({
  name: 'espace-parents',
  hooks: {
    'astro:server:setup': ({ server }) => {
      // Tout devant, et une fois qu'Astro a rangé ses propres contrôles : sinon il refuse les adresses sans « / » à la fin, alors qu'en ligne il n'y en a pas.
      setTimeout(() => server.middlewares.stack.unshift({ route: '/api/espace', handle: async (q, r) => {
        try {
          const morceaux = [];
          for await (const m of q) morceaux.push(m);
          const { default: empreinte } = await import('../../api/_empreinte.js');
          const reponse = await repondre(new Request(`http://localhost/api/espace${q.url.replace(/^\//, '')}`, {
            method: q.method, headers: { 'x-plv': q.headers['x-plv'] ?? '' }, ...(q.method === 'PUT' && { body: Buffer.concat(morceaux) }) }), rangement, empreinte);
          r.writeHead(reponse.status, Object.fromEntries(reponse.headers)).end(Buffer.from(await reponse.arrayBuffer()));
        } catch (e) { r.writeHead(500).end(e.message); }
      } }));
    },
  },
});
