import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, inject, signal, OnDestroy } from '@angular/core';
import { JOURNEY } from '../../../core/data/journey.data';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-journey',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <section class="section" id="journey" aria-labelledby="journey-title">
      <div class="container">
        <div class="header">
          <p class="eyebrow">/ 03 Journey</p>
          <h2 id="journey-title" class="h2" appReveal>From business studies → software development.</h2>
        </div>
        <div class="timeline">
          <span class="line" aria-hidden="true"><span class="fill" [style.transform]="'scaleY(' + progress() + ')'"></span></span>
          <ol class="list">
          @for (j of items; track j.title; let i = $index) {
            <li class="node" appReveal>
              <span class="num" aria-hidden="true">{{ (i + 1).toString().padStart(2, '0') }}</span>
              <div class="text">
                <p class="eyebrow">{{ j.when }} · {{ j.kind }}</p>
                <h3>{{ j.title }}</h3>
                <p class="desc">{{ j.description }}</p>
              </div>
              <div class="card tint-{{ j.card.tint }}" aria-hidden="true">
                <span class="big">{{ j.card.big }}</span>
                @if (j.card.chips) {
                  <ul class="chips">@for (c of j.card.chips; track c) { <li>{{ c }}</li> }</ul>
                }
              </div>
            </li>
          }
          </ol>
        </div>
      </div>
    </section>
  `,
  styleUrl: './journey.css',
})
export class Journey implements OnDestroy {
  protected readonly items = JOURNEY;
  protected readonly progress = signal(1);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private onScroll?: () => void;

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const tl = this.el.nativeElement.querySelector<HTMLElement>('.timeline');
      if (!tl) return;
      this.onScroll = () => {
        const r = tl.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = (vh * 0.7 - r.top) / r.height;
        this.progress.set(Math.min(1, Math.max(0, p)));
      };
      this.onScroll();
      window.addEventListener('scroll', this.onScroll, { passive: true });
    });
  }

  ngOnDestroy(): void {
    if (this.onScroll) window.removeEventListener('scroll', this.onScroll);
  }
}
