import { existsSync } from 'node:fs';

/**
 * Donne la photo voulue si elle est déjà arrivée, sinon une photo du site en attendant.
 * Dès que les parents envoient la photo voulue, elle prend sa place toute seule.
 */
export const photo = (voulue: string, secours: string) => (existsSync(`public${voulue}`) ? voulue : secours);
