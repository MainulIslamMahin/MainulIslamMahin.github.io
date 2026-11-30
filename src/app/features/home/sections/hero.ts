import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE, TECH } from '../../../core/data/profile.data';
import { IntroService } from '../../../core/services/intro.service';
import { ScrollSpyService } from '../../../core/services/scroll-spy.service';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="hero on-dark" id="home" aria-labelledby="hero-title">
      <div class="backdrop" aria-hidden="true">
        <span class="light l1"></span><span class="light l2"></span><span class="light l3"></span>
        <span class="scrim"></span>
      </div>
      <span class="nav-zone" #navZone aria-hidden="true"></span>

      <div class="container inner">
        <div class="text" [class.intro-hidden]="!intro.done()">
          <span class="hero-chip"><i></i>{{ p.heroChip }}</span>
          <h1 id="hero-title">{{ p.heroHeadline.strong }} <span class="dim">{{ p.heroHeadline.dim }}</span></h1>
          <p class="sub">{{ p.heroSubText }}</p>
          <div class="ctas">
            <a class="btn btn-lime" routerLink="/" fragment="projects">View Projects</a>
            <a class="btn btn-white" [href]="p.cvUrl" download>Download CV</a>
          </div>
        </div>

        <div class="photo">
          <img [src]="p.photo.sources[2].src" [attr.srcset]="srcset" sizes="(max-width: 899px) min(88vw, 480px), 46vw" [width]="p.photo.width" [height]="p.photo.height" fetchpriority="high" decoding="async" [alt]="p.photo.alt" />
        </div>
      </div>

      <div class="fade" aria-hidden="true"></div>

      <div class="tech">
        <p class="eyebrow">Technologies I work with</p>
        <div class="marquee">
          <ul class="track">
            @for (t of tech; track t.name) { <li>@if (t.logo) { <img [src]="t.logo" alt="" width="24" height="24" loading="lazy" /> }<span>{{ t.name }}</span></li> }
          </ul>
          <ul class="track" aria-hidden="true">
            @for (t of tech; track t.name) { <li>@if (t.logo) { <img [src]="t.logo" alt="" width="24" height="24" loading="lazy" /> }<span>{{ t.name }}</span></li> }
          </ul>
        </div>
      </div>
    </section>
  `,
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly p = PROFILE;
  protected readonly tech = TECH;
  protected readonly srcset = PROFILE.photo.sources.map((s) => `${s.src} ${s.width}w`).join(", ");
  protected readonly intro = inject(IntroService);
  private readonly spy = inject(ScrollSpyService);
  private readonly navZone = viewChild.required<ElementRef<HTMLElement>>('navZone');

  constructor() {
    afterNextRender(() => {
      this.spy.observeHero(this.navZone().nativeElement);
      this.intro.start();
    });
  }
}
