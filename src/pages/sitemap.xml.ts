import type { APIRoute } from 'astro';

const routes = [
  '/',
  '/projets/wash-project/',
  '/projets/wash-project/parcours/',
  '/projets/wash-project/water/',
  '/projets/wash-project/assainissement/',
  '/projets/wash-project/hygiene/',
  '/projets/wash-project/agriculture/',
  '/projets/education/',
  '/projets/entrepreunariat/',
  '/blog/',
  '/de-nouvelles-perspectives/',
  '/category/humour/',
  '/category/opinions/',
  '/a-propos/',
  '/comment-aider/',
  '/faire-un-don/',
  '/faire-un-don/spot-wash/',
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://partagelavie.org');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${new URL(route, base).href}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
