import { SkillGroup } from '../models/content.model';

export const SKILLS: SkillGroup[] = [
  {
    index: '01',
    area: 'Backend',
    title: 'Java & Spring',
    description: 'REST APIs, data access and security.',
    art: 'images/skills/backend-glass.webp',
    tint: 'linear-gradient(160deg, #e6fbf4, #bff0dc)',
    items: [
      'Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Bean Validation',
      'JWT Authentication', 'Flyway', 'Maven', 'PostgreSQL', 'Oracle 19c', 'SQL',
    ],
  },
  {
    index: '02',
    area: 'Frontend',
    title: 'Angular & Web',
    description: 'Responsive portals in TypeScript.',
    art: 'images/skills/frontend-glass.webp',
    tint: 'linear-gradient(160deg, #e5f7fd, #f6d9f3)',
    items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    index: '03',
    area: 'Mobile',
    title: 'Android & Flutter',
    description: 'Native and cross-platform apps.',
    art: 'images/skills/mobile-glass.webp',
    tint: 'linear-gradient(160deg, #f1e8fe, #dcc6fb)',
    items: ['Jetpack Compose', 'Hilt', 'Retrofit', 'Flutter', 'Dart'],
  },
];

export const TOOLS = ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'JUnit'];
export const ALSO_TRAINED = ['Servlets', 'JSP', 'JSF', 'JasperReports', 'UML', 'XML'];
