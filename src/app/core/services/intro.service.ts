import { Injectable, signal } from '@angular/core';

/** O1: hero text + navbar blur-fade in ~1.2 s after first paint (instant under reduced motion). */
@Injectable({ providedIn: 'root' })
export class IntroService {
  readonly done = signal(false);
  private started = false;

  start(): void {
    if (this.started) return;
    this.started = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) this.done.set(true);
    else setTimeout(() => this.done.set(true), 1200);
  }

  finish(): void {
    this.started = true;
    this.done.set(true);
  }
}
