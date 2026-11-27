import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { IntroService } from '../../core/services/intro.service';

@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="nf">
      <div class="container">
        <p class="eyebrow">/ 404</p>
        <h1 class="h2">This page doesn't exist.</h1>
        <p class="lead">The link may be broken, or the page may have moved.</p>
        <a class="btn btn-lime" routerLink="/">Back to home</a>
      </div>
    </section>
  `,
  styles: `
    .nf { min-height: 70svh; display: grid; align-items: center; padding: calc(var(--nav-h) + var(--nav-top) + 64px) 0 64px;
      background: radial-gradient(60% 60% at 80% 0%, #e3f1fc, #fff); }
    .h2 { margin-top: 14px; }
    .lead { margin: 14px 0 28px; }
  `,
})
export class NotFoundPage {
  constructor() {
    inject(IntroService).finish();
    inject(SeoService).set({ title: 'Page not found · Md. Mainul Islam', description: 'This page does not exist.', path: '/404', noindex: true });
  }
}
