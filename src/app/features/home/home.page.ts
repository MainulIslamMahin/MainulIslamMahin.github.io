import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Journey } from './sections/journey';
import { Contact } from './sections/contact';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { SeoService } from '../../core/services/seo.service';
import { PROFILE } from '../../core/data/profile.data';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, About, Skills, Projects, Journey, Contact],
  template: `
    <app-hero />
    <app-about />
    <app-skills />
    <app-projects />
    <app-journey />
    <app-contact />
  `,
})
export class HomePage implements OnDestroy {
  private readonly spy = inject(ScrollSpyService);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const seo = inject(SeoService);
    seo.set({
      title: `${PROFILE.displayName} · ${PROFILE.jobTitle}`,
      description:
        'Md. Mainul Islam is a software developer in Bangladesh who builds REST APIs, web portals and mobile apps with Java, Spring Boot, Angular and Flutter.',
      path: '/',
    });
    seo.setPersonJsonLd();
    afterNextRender(() => {
      this.spy.observeSections(Array.from(this.el.nativeElement.querySelectorAll<HTMLElement>('section[id]')));
    });
  }

  ngOnDestroy(): void {
    this.spy.reset();
  }
}
