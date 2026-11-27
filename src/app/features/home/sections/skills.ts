import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALSO_TRAINED, SKILLS, TOOLS } from '../../../core/data/skills.data';
import { SkillGroup } from '../../../core/models/content.model';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { Icon } from '../../../shared/ui/icon';

@Component({
  selector: 'app-skill-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, RouterLink],
  template: `
    <article class="card" [class.open]="expanded()" [style.--tint]="s().tint">
      <button class="toggle" type="button" (click)="expanded.set(!expanded())"
              [attr.aria-expanded]="expanded()" [attr.aria-controls]="'panel-' + s().index">
        <span class="visually-hidden">Show what's included in {{ s().title }}</span>
      </button>
      <div class="head">
        <p class="eyebrow">{{ s().index }} — {{ s().area }}</p>
        <h3 class="h3">{{ s().title }}</h3>
        <p class="desc">{{ s().description }}</p>
      </div>
      <div class="art" aria-hidden="true"><img [src]="s().art" alt="" width="900" height="700" loading="lazy" decoding="async" /></div>
      <div class="panel" [id]="'panel-' + s().index">
        <p class="eyebrow">What's included:</p>
        <ul>
          @for (item of s().items; track item; let i = $index) {
            <li [style.--i]="i"><span class="tick"><app-icon name="check" [size]="11" /></span>{{ item }}</li>
          }
        </ul>
        <a class="see" routerLink="/" fragment="projects">See it in DCMS <span class="arrow"><app-icon name="arrow-right" [size]="14" /></span></a>
      </div>
    </article>
  `,
  styleUrl: './skill-card.css',
})
export class SkillCard {
  readonly s = input.required<SkillGroup>();
  protected readonly expanded = signal(false);
}

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SkillCard, RevealDirective],
  template: `
    <section class="section" id="skills" aria-labelledby="skills-title">
      <div class="container">
        <div class="header">
          <p class="eyebrow">Technical skills</p>
          <h2 id="skills-title" class="h2" appReveal>What I work with.</h2>
        </div>
        <div class="cards">
          @for (s of skills; track s.index; let i = $index) {
            <app-skill-card [s]="s" appReveal [revealDelay]="i * 80" />
          }
        </div>
        <div class="tools" appReveal>
          <p><span class="eyebrow">Tools:</span> {{ tools.join(' · ') }}</p>
          <p><span class="eyebrow">Also trained in:</span> {{ also.join(' · ') }}</p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .header { margin-bottom: 40px; } .header .h2 { margin-top: 14px; }
    .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .tools { display: flex; flex-wrap: wrap; gap: 8px 36px; margin-top: 28px; color: var(--muted); font-size: var(--fs-small); }
    .tools .eyebrow { margin-right: 6px; color: var(--ink); }
    @media (max-width: 899px) { .header { display: block; } .header .eyebrow { margin-bottom: 14px; } .cards { grid-template-columns: 1fr; } }
  `,
})
export class Skills {
  protected readonly skills = SKILLS;
  protected readonly tools = TOOLS;
  protected readonly also = ALSO_TRAINED;
}
