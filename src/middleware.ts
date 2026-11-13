import { defineMiddleware } from 'astro:middleware';

// The deployment build can still replace the homepage with /travaux via
// `npm run build:travaux`. Local development should show the real site by default;
// set PUBLIC_MAINTENANCE_PREVIEW=true only when the waiting page needs reviewing.
export const onRequest = defineMiddleware((context, next) => {
  if (
    import.meta.env.DEV &&
    import.meta.env.PUBLIC_MAINTENANCE_PREVIEW === 'true' &&
    context.url.pathname === '/'
  ) {
    return context.rewrite('/travaux/');
  }

  return next();
});
