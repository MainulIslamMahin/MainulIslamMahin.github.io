import { Directive, ElementRef, afterNextRender, inject, input, OnDestroy } from '@angular/core';

/** Fade-up + blur reveal, once per element. Content is visible without JS and under reduced motion. */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class RevealDirective implements OnDestroy {
  readonly revealDelay = input(0);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const node = this.el.nativeElement;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || typeof IntersectionObserver === 'undefined') {
        node.classList.add('is-visible');
        return;
      }
      if (this.revealDelay()) node.style.transitionDelay = `${this.revealDelay()}ms`;
      this.observer = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            node.classList.add('is-visible');
            this.observer?.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      this.observer.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
