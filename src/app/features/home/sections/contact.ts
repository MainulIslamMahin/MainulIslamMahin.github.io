import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT } from '../../../core/data/contact.data';
import { CopyDirective } from '../../../shared/directives/copy.directive';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { Icon } from '../../../shared/ui/icon';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, CopyDirective, RevealDirective],
  template: `
    <section class="section" id="contact" aria-labelledby="contact-title">
      <div class="container">
        <div class="panel" appReveal>
          <div class="intro">
            <p class="eyebrow">/ 04 Contact</p>
            <h2 id="contact-title" class="h2">Let's build something useful.</h2>
            <p class="lead">Open to software developer roles across backend, web and mobile. Willing to relocate to Dhaka.</p>
            <a class="btn btn-lime" [href]="'mailto:' + c.email">Send an Email <app-icon name="arrow-up-right" [size]="14" /></a>
          </div>
          <ul class="cards">
            <li class="item">
              <span class="ico"><app-icon name="mail" [size]="18" /></span>
              <span class="eyebrow">Email</span>
              <a [href]="'mailto:' + c.email">{{ c.email }}</a>
              <button class="copy" [appCopy]="c.email" copyLabel="Email copied" aria-label="Copy email address"><app-icon name="copy" [size]="15" /></button>
            </li>
            <li class="item">
              <span class="ico"><app-icon name="phone" [size]="18" /></span>
              <span class="eyebrow">Phone</span>
              <a [href]="'tel:' + c.phone.tel">{{ c.phone.display }}</a>
              <button class="copy" [appCopy]="c.phone.display" copyLabel="Phone number copied" aria-label="Copy phone number"><app-icon name="copy" [size]="15" /></button>
            </li>
            <li class="item">
              <span class="ico"><app-icon name="linkedin" [size]="18" /></span>
              <span class="eyebrow">LinkedIn</span>
              <a [href]="c.linkedin.url" target="_blank" rel="noopener">{{ c.linkedin.label }}</a>
            </li>
            <li class="item">
              <span class="ico"><app-icon name="github" [size]="18" /></span>
              <span class="eyebrow">GitHub</span>
              <a [href]="c.github.url" target="_blank" rel="noopener">{{ c.github.label }}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .panel { display: grid; grid-template-columns: 45% 1fr; gap: 40px; padding: 48px; border-radius: var(--radius-card);
      background: linear-gradient(160deg, #e3f1fc, #ffffff 70%); border: 1px solid #eaf1f7; }
    .intro .h2 { margin-top: 14px; }
    .intro .lead { margin: 16px 0 26px; }
    .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-content: center; }
    .item { position: relative; display: grid; gap: 4px; align-content: start; padding: 18px 18px 14px; border-radius: 18px; background: rgba(255, 255, 255, .85); box-shadow: var(--shadow-soft); min-width: 0; }
    .item a { display: inline-flex; align-items: flex-start; padding-top: 4px; min-height: 44px; font-weight: 600; font-size: .875rem; text-decoration: none; overflow-wrap: anywhere; }
    .item a:hover { text-decoration: underline; }
    .ico { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: #f1f4f7; margin-bottom: 6px; }
    .copy { position: absolute; right: 8px; top: 8px; width: 44px; height: 44px; border-radius: 50%; border: 0; display: grid; place-items: center;
      background: #f4f5f7; cursor: pointer; }
    .copy:hover { background: var(--accent); }
    @media (max-width: 899px) { .panel { grid-template-columns: 1fr; padding: 28px 20px; } .cards { grid-template-columns: 1fr; } }
  `,
})
export class Contact {
  protected readonly c = CONTACT;
}
