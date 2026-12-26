// Le même chiffrement que dans la page : 12 octets au hasard, puis AES-256-GCM.
import { createDecipheriv, createHash } from 'node:crypto';

export const jeton = (cle) => createHash('sha256').update('plv-espace:' + cle).digest('hex');
export function ouvrir(cle, octets) {
  const b = Buffer.from(octets), d = createDecipheriv('aes-256-gcm', Buffer.from(cle, 'base64url'), b.subarray(0, 12));
  d.setAuthTag(b.subarray(-16));
  return Buffer.concat([d.update(b.subarray(12, -16)), d.final()]);
}
