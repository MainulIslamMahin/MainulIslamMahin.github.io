import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { PROFILE } from '../../../core/data/profile.data';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <section class="section" id="about" aria-labelledby="about-title">
      <div class="container grid">
        <div class="left">
          <p class="eyebrow">/ 01 About</p>
          <div class="badge" aria-hidden="true"><img src="images/mi-monogram.svg" width="26" height="26" alt="" /></div>
          <p class="note">BBA graduate turned software developer.</p>
        </div>
        <div class="right">
          <h2 id="about-title" class="h2" appReveal>One developer. Backend to mobile.</h2>
          <p class="lead" appReveal [revealDelay]="80">
            Completed the 788-hour IsDB-BISEW programme and independently built the Diagnostic Center Management
            System (DCMS), including its CuraZen patient portal. Open to relocating to Dhaka.
          </p>
          <ul class="facts" appReveal [revealDelay]="160">
            <li class="chip">{{ p.location }}</li>
            <li class="chip">{{ p.languages.join(' · ') }}</li>
            <li class="chip">Open to Dhaka</li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: 22% 1fr; column-gap: 36%; }
    .left .eyebrow { margin-bottom: 22px; }
    .badge { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
      background: linear-gradient(145deg, #f7f9fb, #e9eef3); box-shadow: inset 0 1px 0 #fff, var(--shadow-soft); }
    .note { margin-top: 14px; max-width: 220px; font-size: var(--fs-small); color: var(--muted); }
    .right .lead { margin-top: 20px; font-size: 1rem; }
    .facts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
    @media (max-width: 1199px) { .grid { column-gap: 12%; grid-template-columns: 26% 1fr; } }
    @media (max-width: 899px) { .grid { grid-template-columns: 1fr; row-gap: 28px; } }
  `,
})
export class About {
  protected readonly p = PROFILE;
}
