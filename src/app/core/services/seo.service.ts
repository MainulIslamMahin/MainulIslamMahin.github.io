import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { OG_IMAGE, SITE_URL } from '../data/site.config';
import { CONTACT } from '../data/contact.data';
import { PROFILE } from '../data/profile.data';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  set(opts: { title: string; description: string; path: string; noindex?: boolean }): void {
    const url = SITE_URL + opts.path;
    this.title.setTitle(opts.title);
    const tags: Record<string, string> = {
      description: opts.description,
      'og:title': opts.title,
      'og:description': opts.description,
      'og:type': 'website',
      'og:url': url,
      'og:image': OG_IMAGE,
      'og:image:width': '1200',
      'og:image:height': '630',
      'twitter:card': 'summary_large_image',
      'twitter:title': opts.title,
      'twitter:description': opts.description,
      'twitter:image': OG_IMAGE,
      robots: opts.noindex ? 'noindex' : 'index,follow',
    };
    for (const [k, v] of Object.entries(tags)) {
      const attr = k.startsWith('og:') ? 'property' : 'name';
      this.meta.updateTag({ [attr]: k, content: v });
    }
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
  }

  setPersonJsonLd(): void {
    const id = 'person-jsonld';
    if (this.doc.getElementById(id)) return;
    const script = this.doc.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: PROFILE.displayName,
      jobTitle: PROFILE.jobTitle,
      url: SITE_URL + '/',
      image: OG_IMAGE,
      address: { '@type': 'PostalAddress', addressLocality: 'Munshiganj', addressCountry: 'BD' },
      sameAs: [CONTACT.github.url, CONTACT.linkedin.url],
    });
    this.doc.head.appendChild(script);
  }
}
