import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_LINKS, PROFILE } from '../../core/data/profile.data';
import { CONTACT } from '../../core/data/contact.data';
import { Icon } from '../../shared/ui/icon';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <footer class="footer">
      <div class="container top">
        <div class="id">
          <a class="brand" routerLink="/" aria-label="Mainul Islam, home">
            <img src="images/mi-monogram.svg" width="32" height="32" alt="" /> {{ profile.logoName }}
          </a>
          <p class="tag">{{ profile.jobTitle }}</p>
        </div>
        <nav aria-label="Footer">
          <ul class="nav">
            @for (l of links; track l.id) { <li><a routerLink="/" [fragment]="l.id">{{ l.label }}</a></li> }
          </ul>
        </nav>
        <div class="right">
          <div class="icons">
            <a [href]="contact.github.url" target="_blank" rel="noopener" aria-label="GitHub"><app-icon name="github" [size]="18" /></a>
            <a [href]="contact.linkedin.url" target="_blank" rel="noopener" aria-label="LinkedIn"><app-icon name="linkedin" [size]="18" /></a>
            <a [href]="'mailto:' + contact.email" aria-label="Email"><app-icon name="mail" [size]="18" /></a>
            <a [href]="'tel:' + contact.phone.tel" aria-label="Phone {{ contact.phone.display }}"><app-icon name="phone" [size]="18" /></a>
          </div>
          <a class="btn btn-white btn-sm" [href]="profile.cvUrl" download><app-icon name="download" /> Download CV</a>
        </div>
      </div>
      <div class="container bottom">
        <span>© 2026 {{ profile.displayName }}</span>
        <a class="btn btn-white btn-sm" href="#top" (click)="toTop($event)">Back to top <app-icon name="arrow-up" /></a>
      </div>
      <div class="wordmark" aria-hidden="true">MAINUL ISLAM</div>
    </footer>
  `,
  styles: `
    .footer { border-top: 1px solid var(--line); padding-top: 64px; overflow: hidden; }
    .top { display: grid; grid-template-columns: 1.2fr 1fr auto; gap: 32px; align-items: start; }
    .brand { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 600; text-decoration: none; }
    .tag { color: var(--muted); font-size: var(--fs-small); margin-top: 10px; }
    .nav { display: flex; flex-wrap: wrap; margin-left: -9px; }
    .nav a { display: inline-flex; align-items: center; min-height: 44px; padding-inline: 9px; font-size: var(--fs-small); font-weight: 500; text-decoration: none; color: var(--muted); }
    .nav a:hover { color: var(--ink); }
    .right { display: grid; justify-items: end; gap: 14px; }
    .icons { display: flex; gap: 6px; }
    .icons a { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: #f4f5f7; }
    .icons a:hover { background: var(--accent); color: var(--accent-ink); }
    .bottom { display: flex; justify-content: space-between; align-items: center; margin-top: 40px; color: var(--muted); font-size: var(--fs-small); }
    .wordmark { font-size: 13vw; font-weight: 700; letter-spacing: -0.04em; line-height: .8; text-align: center; white-space: nowrap;
      color: transparent; -webkit-text-stroke: 1px rgba(17, 17, 17, .1); margin-top: 28px; transform: translateY(12%); user-select: none; }
    @media (max-width: 899px) { .top { grid-template-columns: 1fr; } .right { justify-items: start; } }
  `,
})
export class Footer {
  protected readonly links = NAV_LINKS;
  protected readonly profile = PROFILE;
  protected readonly contact = CONTACT;

  protected toTop(ev: Event): void {
    ev.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }
}
