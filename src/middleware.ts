import { defineMiddleware } from 'astro:middleware';

// The deployment build replaces the homepage with /travaux after Astro builds.
// Mirror that behaviour during local development so opening localhost shows the
// same temporary page rather than the unfinished site.
export const onRequest = defineMiddleware((context, next) => {
  if (import.meta.env.DEV && context.url.pathname === '/') {
    return context.rewrite('/travaux/');
  }

  return next();
});
