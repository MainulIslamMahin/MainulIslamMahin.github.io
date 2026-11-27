import { NavLink, Profile, Tech } from '../models/content.model';

export const PROFILE: Profile = {
  displayName: 'Md. Mainul Islam',
  logoName: 'Mainul Islam',
  jobTitle: 'Software Developer',
  heroChip: 'Software Developer · Open to work',
  heroHeadline: {
    strong: 'Software Developer',
    dim: 'building web & mobile apps.',
  },
  heroSubText:
    "I'm a software developer who builds REST APIs, web applications and mobile apps. I've worked on a complete Diagnostic Center Management System, including its CuraZen patient portal, using modern web and mobile technologies.",
  location: 'Louhajong, Munshiganj',
  languages: ['Bangla', 'English', 'Hindi'],
  photo: {
    alt: 'Portrait of Md. Mainul Islam in a light blue shirt',
    width: 1106,
    height: 1262,
    sources: [
      { src: 'images/profile/mainul-portrait-560.webp', width: 560 },
      { src: 'images/profile/mainul-portrait-880.webp', width: 880 },
      { src: 'images/profile/mainul-portrait-1106.webp', width: 1106 },
    ],
  },
  cvUrl: 'cv/Md_Mainul_Islam_CV_Public.pdf',
};

export const NAV_LINKS: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

/** Logos: Simple Icons (CC0) SVG data, trademarks of their owners. Java has no licensed icon, so it is a wordmark. */
export const TECH: Tech[] = [
  { name: 'Java' },
  { name: 'Spring Boot', logo: 'images/tech/springboot.svg' },
  { name: 'PostgreSQL', logo: 'images/tech/postgresql.svg' },
  { name: 'Angular', logo: 'images/tech/angular.svg' },
  { name: 'TypeScript', logo: 'images/tech/typescript.svg' },
  { name: 'Flutter', logo: 'images/tech/flutter.svg' },
  { name: 'Docker', logo: 'images/tech/docker.svg' },
  { name: 'Git', logo: 'images/tech/git.svg' },
];
