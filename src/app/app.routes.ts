import { Routes } from '@angular/router';
import { HomePage } from './features/home/home.page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'projects/dcms', loadComponent: () => import('./features/case-study/dcms.page').then((m) => m.DcmsPage) },
  { path: '404', loadComponent: () => import('./features/not-found/not-found.page').then((m) => m.NotFoundPage) },
  { path: '**', loadComponent: () => import('./features/not-found/not-found.page').then((m) => m.NotFoundPage) },
];
