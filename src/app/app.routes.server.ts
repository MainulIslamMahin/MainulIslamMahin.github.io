import { RenderMode, ServerRoute } from '@angular/ssr';

/** Static prerender for GitHub Pages; 404 is copied to 404.html after the build. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'projects/dcms', renderMode: RenderMode.Prerender },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
