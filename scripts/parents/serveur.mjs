/**
 * Garde les fichiers chiffrés de l'espace des parents. Le même code sert en ligne (api/espace.js)
 * et sur ce Mac (integration.mjs) ; seul l'endroit où l'on range change.
 *   GET  /api/espace              liste des fichiers [{ nom, taille, quand }]
 *   GET  /api/espace?nom=doc/abc  un fichier
 *   PUT  /api/espace?nom=doc/abc  écrire un fichier
 */
import { createHash, timingSafeEqual } from 'node:crypto';

const NOM = /^(doc|fichier)\/[a-z0-9-]{1,80}$/;
const MAX = 4.3e6;
const dire = (code, texte) => new Response(texte, { status: code, headers: { 'cache-control': 'no-store' } });

export async function repondre(demande, rangement, empreinte) {
  const recue = createHash('sha256').update(demande.headers.get('x-plv') ?? '').digest();
  if (!timingSafeEqual(recue, Buffer.from(empreinte, 'hex'))) return dire(403, 'Non');
  if (!rangement) return dire(503, 'Pas encore de rangement en ligne');
  const nom = new URL(demande.url, 'http://x').searchParams.get('nom');
  if (demande.method === 'GET' && !nom) return Response.json(await rangement.liste(), { headers: { 'cache-control': 'no-store' } });
  if (!NOM.test(nom ?? '')) return dire(400, 'Nom refusé');
  if (demande.method === 'GET') {
    const corps = await rangement.lire(nom);
    return corps ? new Response(corps, { headers: { 'cache-control': 'no-store', 'content-type': 'application/octet-stream' } }) : dire(404, 'Rien');
  }
  if (demande.method !== 'PUT') return dire(405, 'Non');
  const corps = Buffer.from(await demande.arrayBuffer());
  if (!corps.length || corps.length > MAX) return dire(413, 'Taille refusée');
  await rangement.ecrire(nom, corps);
  return dire(200, 'ok');
}
