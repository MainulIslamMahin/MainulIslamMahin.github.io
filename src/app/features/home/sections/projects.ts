import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DCMS } from '../../../core/data/projects.data';
import { Project, ProjectPart } from '../../../core/models/content.model';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { Icon } from '../../../shared/ui/icon';

@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  host: { '[style.--n]': 'n()' },
  template: `
    <article class="card tint-{{ part().tint }}" [attr.aria-labelledby]="'p-' + n()">
      <div class="row">
        <span class="index">{{ part().index }}</span>
        <h3 class="strip-title" aria-hidden="true">{{ part().title }}</h3>
        <div class="btns">
          @if (project().links.github; as gh) {
            <a class="btn btn-white btn-sm" [href]="gh" target="_blank" rel="noopener">GitHub <app-icon name="arrow-up-right" [size]="14" /></a>
          }
          <a class="btn btn-white btn-sm" routerLink="/projects/dcms">View Case Study <app-icon name="arrow-up-right" [size]="14" /></a>
        </div>
      </div>
      <h3 class="h3 title" [id]="'p-' + n()">{{ part().title }}</h3>
      <p class="summary">{{ part().summary }}</p>
      <ul class="stats">
        @for (st of part().stats; track st.label) { <li><strong>{{ st.value }}</strong><span>{{ st.label }}</span></li> }
      </ul>
      <div class="bottom">
        <dl class="meta">
          <div><dt class="eyebrow">Role</dt><dd>{{ part().role }}</dd></div>
          <div><dt class="eyebrow">Stack</dt><dd>{{ part().stack.join(' · ') }}</dd></div>
        </dl>
        <div class="tiles" [class.empty]="!part().images.length" [class.single]="part().images.length === 1" [attr.tabindex]="swipes() && part().images.length > 1 ? 0 : null" [attr.role]="swipes() && part().images.length > 1 ? 'group' : null"
             [attr.aria-label]="swipes() && part().images.length > 1 ? 'Screenshots, swipe sideways' : null">
          @for (t of tiles(); track $index) {
            @if (t) {
              <figure class="tile" [class.phone]="t.device === 'phone'">
                @if (t.device === 'phone') {
                  <div class="device"><img [src]="t.src" [alt]="t.alt" width="712" height="1448" loading="lazy" decoding="async" /></div>
                } @else {
                  <img class="shot" [src]="t.src" [alt]="t.alt" width="1265" height="1244" loading="lazy" decoding="async" />
                }
                <figcaption>{{ t.label }}</figcaption>
              </figure>
            } @else {
              <div class="tile placeholder" aria-hidden="true"></div>
            }
          }
        </div>
      </div>
    </article>
  `,
  styleUrl: './project-card.css',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly part = input.required<ProjectPart>();
  readonly n = input.required<number>();
  /** Always 3 tiles: approved screenshots first, then tinted placeholders (O5). */
  protected readonly tiles = computed(() => [0, 1, 2].map((i) => this.part().images[i] ?? null));
  /** Below 900 px the tiles scroll sideways, so the row must be reachable by keyboard. */
  protected readonly swipes = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const mq = window.matchMedia('(max-width: 899px)');
      const update = () => this.swipes.set(mq.matches);
      update();
      mq.addEventListener('change', update);
      destroyRef.onDestroy(() => mq.removeEventListener('change', update));
    });
  }
}

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectCard, RevealDirective],
  template: `
    <section class="section" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <div class="header">
          <p class="eyebrow">/ 02 Selected work</p>
          <h2 id="projects-title" class="h2" appReveal>One real system, built end to end.</h2>
          <p class="lead" appReveal [revealDelay]="80">
            The Diagnostic Center Management System (DCMS), from database to patient portal and mobile apps.
            {{ dcms.ownership }}.
          </p>
        </div>
        <div class="stack">
          @for (part of dcms.parts; track part.index; let i = $index) {
            <app-project-card [project]="dcms" [part]="part" [n]="i" />
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .header { max-width: 640px; margin-bottom: 44px; }
    .header .h2 { margin-top: 14px; }
    .header .lead { margin-top: 16px; }
    .stack { display: grid; gap: 40px; }
  `,
})
export class Projects {
  protected readonly dcms = DCMS;
}
