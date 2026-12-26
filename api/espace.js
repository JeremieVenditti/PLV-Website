// Espace des parents, en ligne : tout arrive déjà chiffré par le navigateur, voir scripts/parents/serveur.mjs.
import { get, list, put } from '@vercel/blob';
import empreinte from './_empreinte.js';
import { repondre } from '../scripts/parents/serveur.mjs';

const debut = 'espace/';
const rangement = {
  async liste() {
    const tout = [];
    let cursor;
    do {
      const r = await list({ prefix: debut, cursor, limit: 1000 });
      tout.push(...r.blobs.map((b) => ({ nom: b.pathname.slice(debut.length), taille: b.size, quand: new Date(b.uploadedAt).getTime() })));
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor);
    return tout;
  },
  async lire(nom) {
    // Sans le cache : un document vient peut-être d'être remplacé.
    const r = await get(debut + nom, { access: 'private', useCache: false });
    return r?.statusCode === 200 ? r.stream : null;
  },
  ecrire: (nom, corps) => put(debut + nom, corps, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/octet-stream' }),
};
const faire = (demande) => repondre(demande, (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN) && rangement, empreinte);
export const GET = faire;
export const PUT = faire;
