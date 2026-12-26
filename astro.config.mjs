import { defineConfig } from 'astro/config';
import commentaires from './scripts/commentaires/integration.mjs';
import parents from './scripts/parents/integration.mjs';

export default defineConfig({
  site: 'https://partagelavie.org',
  output: 'static',
  trailingSlash: 'always',
  integrations: [commentaires(), parents()],
  devToolbar: { enabled: false },
});
