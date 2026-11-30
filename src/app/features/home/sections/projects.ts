import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DCMS } from '../../../core/data/projects.data';
import { Project, ProjectPart } from '../../../core/models/content.model';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { Icon } from '../../../shared/ui/icon';

/** How much a card shrinks for each card lying on top of it. */
const SCALE_STEP = 0.022;

@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  host: { '[style.--n]': 'n()' },
  template: `
    <article class="card tint-{{ part().tint }}" [class.no-media]="!part().images.length" [attr.aria-labelledby]="'p-' + n()">
      <div class="row">
        <span class="index">{{ part().index }}</span>
        <h3 class="h3 title" [id]="'p-' + n()">{{ part().title }}</h3>
        <div class="btns">
          @if (project().links.github; as gh) {
            <a class="btn btn-white btn-sm" [href]="gh" target="_blank" rel="noopener"><span class="label">GitHub</span> <app-icon name="arrow-up-right" [size]="14" /></a>
          }
          <a class="btn btn-white btn-sm" routerLink="/projects/dcms"><span class="label">View Case Study</span> <app-icon name="arrow-up-right" [size]="14" /></a>
        </div>
      </div>
      <p class="summary">{{ part().summary }}</p>
      <ul class="stats">
        @for (st of part().stats; track st.label) { <li><strong>{{ st.value }}</strong><span>{{ st.label }}</span></li> }
      </ul>
      <div class="bottom">
        <dl class="meta">
          <div><dt class="eyebrow">Role</dt><dd>{{ part().role }}</dd></div>
          <div><dt class="eyebrow">Stack</dt><dd>{{ part().stack.join(' · ') }}</dd></div>
        </dl>
        @if (part().images.length) {
          <div class="tiles" [class.single]="part().images.length === 1">
            @for (t of part().images; track t.src) {
              <figure class="tile" [class.phone]="t.device === 'phone'">
                @if (t.device === 'phone') {
                  <div class="device"><img [src]="t.src" [alt]="t.alt" width="712" height="1448" loading="lazy" decoding="async" /></div>
                } @else {
                  <img class="shot" [src]="t.src" [alt]="t.alt" width="1265" height="1244" loading="lazy" decoding="async" />
                }
                <figcaption>{{ t.label }}</figcaption>
              </figure>
            }
          </div>
        }
      </div>
    </article>
  `,
  styleUrl: './project-card.css',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly part = input.required<ProjectPart>();
  readonly n = input.required<number>();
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
        <div class="stack" #stack [style.--count]="dcms.parts.length">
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
    /* Flex, not grid: a sticky grid item may only stick inside its own row. */
    .stack { --strip: 56px; --gap: 120px; --base: calc(var(--nav-h) + var(--nav-top) + 16px); position: relative; isolation: isolate; display: flex; flex-direction: column; }
    /* keeps the finished stack on screen for a moment before it scrolls away */
    .stack::after { content: ''; flex: none; height: 24svh; }
    @media (max-width: 639px) { .stack { --strip: 52px; --gap: 108px; --base: calc(var(--nav-h) + var(--nav-top) + 8px); } }
    @media (max-height: 500px) { .stack { --base: calc(var(--nav-h) + var(--nav-top) + 6px); --strip: 46px; } }
  `,
})
export class Projects {
  protected readonly dcms = DCMS;
  private readonly stackEl = viewChild.required<ElementRef<HTMLElement>>('stack');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const stack = this.stackEl().nativeElement;
      const hosts = Array.from(stack.querySelectorAll<HTMLElement>('app-project-card'));
      const cards = hosts.map((h) => h.querySelector<HTMLElement>('.card')!);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      let frame = 0;
      let width = 0;

      const paint = () => {
        frame = 0;
        if (reduced.matches) {
          cards.forEach((c) => c.style.removeProperty('--s'));
          return;
        }
        const tops = hosts.map((h) => h.getBoundingClientRect().top);
        // how far each card has slid over the one before it, 0 to 1
        const cover = hosts.map((h, i) => {
          if (!i) return 0;
          const pinned = parseFloat(getComputedStyle(h).top) - parseFloat(getComputedStyle(hosts[i - 1]).top);
          const start = hosts[i - 1].offsetHeight;
          return Math.min(1, Math.max(0, (start - (tops[i] - tops[i - 1])) / Math.max(1, start - pinned)));
        });
        cards.forEach((c, i) => {
          const depth = cover.slice(i + 1).reduce((sum, v) => sum + v, 0);
          c.style.setProperty('--s', (1 - SCALE_STEP * depth).toFixed(4));
        });
      };
      const schedule = () => {
        frame ||= requestAnimationFrame(paint);
      };
      const measure = () => {
        stack.style.removeProperty('--h');
        stack.style.setProperty('--h', `${Math.ceil(Math.max(...cards.map((c) => c.offsetHeight)))}px`);
        schedule();
      };
      // only a width change can change the text height (phone address bars change the height alone)
      const ro = new ResizeObserver(() => {
        if (stack.clientWidth !== width) {
          width = stack.clientWidth;
          measure();
        }
      });
      const onResize = () => {
        if (!window.matchMedia('(pointer: coarse)').matches) measure();
        else schedule();
      };
      ro.observe(stack);
      measure();
      document.fonts?.ready.then(measure);
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', onResize);
      reduced.addEventListener('change', schedule);
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', onResize);
        reduced.removeEventListener('change', schedule);
      });
    });
  }
}
