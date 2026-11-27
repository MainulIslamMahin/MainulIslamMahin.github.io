import { describe, expect, it } from 'vitest';
import { PROFILE, NAV_LINKS, TECH } from './profile.data';
import { SKILLS, TOOLS, ALSO_TRAINED } from './skills.data';
import { DCMS, DCMS_GALLERY, DCMS_MODULES, DCMS_FACTS, DCMS_ROLES } from './projects.data';
import { JOURNEY } from './journey.data';
import { CONTACT } from './contact.data';

const all = JSON.stringify({ PROFILE, NAV_LINKS, TECH, SKILLS, TOOLS, ALSO_TRAINED, DCMS, DCMS_GALLERY, DCMS_MODULES, DCMS_FACTS, DCMS_ROLES, JOURNEY, CONTACT });

describe('content safety (planning doc 04/05)', () => {
  it('has no GPA or CGPA anywhere', () => {
    expect(all).not.toMatch(/\bC?GPA\b/i);
  });

  it('uses only "Software Developer" as the job title', () => {
    expect(PROFILE.jobTitle).toBe('Software Developer');
    expect(all).not.toMatch(/(junior\s+)?java developer/i);
  });

  it('publishes exactly one phone number', () => {
    expect(CONTACT.phone.display).toBe('+880 1726-471614');
    expect(CONTACT.phone.tel).toBe('+8801726471614');
    const phones = all.match(/\+?880[\s-]?\d{4}[\s-]?\d{6}/g) ?? [];
    expect(new Set(phones.map((p) => p.replace(/\D/g, '')))).toEqual(new Set(['8801726471614']));
  });

  it('keeps the GitHub button hidden while the repo is private, and has no demo link', () => {
    expect(DCMS.links.github).toBeUndefined();
    expect(Object.keys(DCMS.links)).not.toContain('demo');
  });

  it('never labels a screenshot as Android', () => {
    for (const img of [...DCMS_GALLERY, ...DCMS.parts.flatMap((p) => p.images)]) {
      expect(['Web', 'Flutter app', 'Mobile App']).toContain(img.label);
    }
  });

  it('uses the approved DCMS / CuraZen naming', () => {
    expect(DCMS.parts.map((p) => p.title)).toEqual([
      'DCMS: Backend & Staff Web Portal',
      'CuraZen Patient Portal',
      'DCMS Mobile Apps (Android & Flutter)',
    ]);
    expect(DCMS.ownership).toBe('Personal project, built independently');
  });

  it('does not mention Kotlin (owner decision)', () => {
    expect(all).not.toMatch(/kotlin/i);
  });

  it('shows at most 3 tiles per card', () => {
    for (const p of DCMS.parts) expect(p.images.length).toBeLessThanOrEqual(3);
  });
});
