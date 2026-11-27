import { JourneyItem } from '../models/content.model';

export const JOURNEY: JourneyItem[] = [
  {
    when: 'Jun 2026',
    kind: 'Project',
    title: 'DCMS development started',
    description: 'Personal project, built independently: backend, web portals and mobile apps.',
    card: { big: 'DCMS', tint: 'blue' },
  },
  {
    when: '2026',
    kind: 'Training',
    title: 'Web & Mobile App Development',
    description:
      'Using Spring Boot, Android & Flutter. IsDB-BISEW IT Scholarship Programme, Round 70, 788 hours, completed.',
    card: {
      big: '788h',
      tint: 'lime',
      chips: ['Java & OOP', 'Oracle 19c', 'Spring Boot', 'Hibernate', 'Angular', 'Android', 'Flutter', 'JasperReports'],
    },
  },
  {
    when: '2023',
    kind: 'Degree',
    title: 'BBA (Honours), Management',
    description: 'Abudharr Ghifari College, National University.',
    card: { big: '2023', tint: 'peach' },
  },
  {
    when: '2019',
    kind: 'HSC',
    title: 'Business Studies',
    description: 'Sreenagar Government College, Dhaka Board.',
    card: { big: '2019', tint: 'lavender' },
  },
  {
    when: '2017',
    kind: 'SSC',
    title: 'Business Studies',
    description: 'Kazir Pagla A.T. Institution, Dhaka Board.',
    card: { big: '2017', tint: 'blue' },
  },
];
