import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SectionId } from '../models/content.model';

/** Active section for the navbar and a separate hero-in-view flag (E5: no tint switching). */
@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly activeSection = signal<SectionId>('home');
  readonly heroInView = signal(true);
  private sectionObserver?: IntersectionObserver;
  private heroObserver?: IntersectionObserver;

  observeSections(elements: HTMLElement[]): void {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') return;
    this.sectionObserver?.disconnect();
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) this.activeSection.set(e.target.id as SectionId);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    elements.forEach((el) => this.sectionObserver!.observe(el));
  }

  observeHero(el: HTMLElement): void {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') return;
    this.heroObserver?.disconnect();
    this.heroObserver = new IntersectionObserver(([e]) => this.heroInView.set(e.isIntersecting), {
      // leaves the "over the hero" state before the navbar reaches the white fade
      rootMargin: '-72px 0px 0px 0px',
    });
    this.heroObserver.observe(el);
  }

  reset(): void {
    this.sectionObserver?.disconnect();
    this.heroObserver?.disconnect();
    this.heroInView.set(false);
    this.activeSection.set('home');
  }
}
