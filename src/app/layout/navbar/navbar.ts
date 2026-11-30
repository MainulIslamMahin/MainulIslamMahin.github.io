import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, effect, inject, signal, viewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NAV_LINKS, PROFILE } from '../../core/data/profile.data';
import { CONTACT } from '../../core/data/contact.data';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { IntroService } from '../../core/services/intro.service';
import { Icon } from '../../shared/ui/icon';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: {
    '(document:keydown.escape)': 'closeAll()',
    '(document:click)': 'onDocClick($event)',
    '(keydown)': 'trapFocus($event)',
  },
})
export class Navbar {
  protected readonly links = NAV_LINKS;
  protected readonly profile = PROFILE;
  protected readonly contact = CONTACT;
  protected readonly spy = inject(ScrollSpyService);
  protected readonly intro = inject(IntroService);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly menuOpen = signal(false);
  protected readonly popoverOpen = signal(false);
  private readonly toggleBtn = viewChild<ElementRef<HTMLButtonElement>>('toggleBtn');

  private readonly url = toSignal(
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)),
  );
  protected readonly isHome = computed(() => {
    const u = this.url()?.urlAfterRedirects ?? this.router.url;
    return u === '/' || u.startsWith('/#') || u.startsWith('/?');
  });
  protected readonly overHero = computed(() => this.isHome() && this.spy.heroInView() && !this.menuOpen());

  constructor() {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => this.closeAll());
    // rotating or widening the window past the mobile layout closes the sheet and unlocks scrolling
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const mq = window.matchMedia('(min-width: 900px)');
      const onChange = () => { if (mq.matches) this.menuOpen.set(false); else this.popoverOpen.set(false); };
      mq.addEventListener('change', onChange);
      destroyRef.onDestroy(() => mq.removeEventListener('change', onChange));
    });
    effect(() => {
      if (typeof document !== 'undefined') document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });
  }

  protected toggle(ev: Event): void {
    ev.stopPropagation();
    const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches;
    if (mobile) {
      this.menuOpen.update((v) => !v);
      if (this.menuOpen()) setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>('.sheet a')?.focus());
    } else {
      this.popoverOpen.update((v) => !v);
    }
  }

  closeAll(): void {
    const wasOpen = this.menuOpen() || this.popoverOpen();
    this.menuOpen.set(false);
    this.popoverOpen.set(false);
    if (wasOpen) this.toggleBtn()?.nativeElement.focus({ preventScroll: true });
  }

  onDocClick(ev: Event): void {
    if (!this.host.nativeElement.contains(ev.target as Node)) {
      this.menuOpen.set(false);
      this.popoverOpen.set(false);
    }
  }

  trapFocus(ev: KeyboardEvent): void {
    if (ev.key !== 'Tab' || !this.menuOpen()) return;
    const items = Array.from(
      this.host.nativeElement.querySelectorAll<HTMLElement>('.bar-toggle, .sheet a, .sheet button'),
    );
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (ev.shiftKey && document.activeElement === first) { last.focus(); ev.preventDefault(); }
    else if (!ev.shiftKey && document.activeElement === last) { first.focus(); ev.preventDefault(); }
  }
}
