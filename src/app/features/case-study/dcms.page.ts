import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DCMS, DCMS_FACTS, DCMS_GALLERY, DCMS_MODULES, DCMS_ROLES } from '../../core/data/projects.data';
import { SeoService } from '../../core/services/seo.service';
import { IntroService } from '../../core/services/intro.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { Icon } from '../../shared/ui/icon';

@Component({
  selector: 'app-dcms-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RevealDirective, Icon],
  templateUrl: './dcms.page.html',
  styleUrl: './dcms.page.css',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class DcmsPage {
  protected readonly p = DCMS;
  protected readonly facts = DCMS_FACTS;
  protected readonly roles = DCMS_ROLES;
  protected readonly modules = DCMS_MODULES;
  protected readonly gallery = DCMS_GALLERY;
  protected readonly lightbox = signal<number | null>(null);
  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');
  private lastFocus: HTMLElement | null = null;

  constructor() {
    inject(IntroService).finish();
    inject(SeoService).set({
      title: 'Diagnostic Center Management System (DCMS) · Md. Mainul Islam',
      description:
        'Case study: DCMS, a diagnostic center management system with a Spring Boot REST API, an Angular staff portal, the CuraZen patient portal, and Android and Flutter apps. Personal project, built independently.',
      path: '/projects/dcms',
    });
  }

  protected open(i: number, ev: Event): void {
    this.lastFocus = ev.currentTarget as HTMLElement;
    this.lightbox.set(i);
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.dialog()?.nativeElement.querySelector<HTMLElement>('.lb-close')?.focus());
  }

  protected close(): void {
    this.lightbox.set(null);
    document.body.style.overflow = '';
    this.lastFocus?.focus();
  }

  protected step(d: number): void {
    const i = this.lightbox();
    if (i === null) return;
    this.lightbox.set((i + d + this.gallery.length) % this.gallery.length);
  }

  onKey(ev: KeyboardEvent): void {
    if (this.lightbox() === null) return;
    if (ev.key === 'Escape') this.close();
    else if (ev.key === 'ArrowRight') this.step(1);
    else if (ev.key === 'ArrowLeft') this.step(-1);
    else if (ev.key === 'Tab') {
      const els = Array.from(this.dialog()?.nativeElement.querySelectorAll<HTMLElement>('button') ?? []);
      const first = els[0], last = els[els.length - 1];
      if (ev.shiftKey && document.activeElement === first) { last.focus(); ev.preventDefault(); }
      else if (!ev.shiftKey && document.activeElement === last) { first.focus(); ev.preventDefault(); }
    }
  }
}
