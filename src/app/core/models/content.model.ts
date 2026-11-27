export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'journey' | 'contact';

export interface NavLink {
  id: SectionId;
  label: string;
}

export interface Profile {
  displayName: string;
  logoName: string;
  jobTitle: 'Software Developer';
  heroChip: string;
  heroHeadline: { strong: string; dim: string };
  heroSubText: string;
  location: string;
  languages: string[];
  photo: { alt: string; width: number; height: number; sources: { src: string; width: number }[] };
  cvUrl: string;
}

export interface SkillGroup {
  index: string;
  area: string;
  title: string;
  description: string;
  art: string;
  tint: string;
  items: string[];
}

export interface Tech {
  name: string;
  logo?: string;
}

export interface ProjectStat {
  value: string;
  label: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  device: 'desktop' | 'phone';
  label: 'Web' | 'Flutter app' | 'Mobile App';
}

export interface ProjectPart {
  index: '(01)' | '(02)' | '(03)';
  title: string;
  summary: string;
  tint: 'blue' | 'peach' | 'lavender';
  stats: ProjectStat[];
  role: string;
  stack: string[];
  /** Up to 3 tiles; missing tiles render as tinted placeholders (O5). */
  images: ProjectImage[];
}

export interface Project {
  slug: 'dcms';
  title: string;
  shortTitle: string;
  subtitle: string;
  ownership: string;
  period: string;
  /** GitHub button renders only when set. No demo link exists by design. */
  links: { github?: string };
  parts: ProjectPart[];
}

/** No grade or result field by design. */
export interface JourneyItem {
  when: string;
  kind: string;
  title: string;
  description: string;
  card: { big: string; tint: 'blue' | 'peach' | 'lavender' | 'lime'; chips?: string[] };
}

export interface Contact {
  email: string;
  phone: { display: string; tel: string };
  linkedin: { label: string; url: string };
  github: { label: string; url: string };
}
