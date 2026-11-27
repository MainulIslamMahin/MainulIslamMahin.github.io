import { Project, ProjectImage } from '../models/content.model';

const M = 'images/projects/dcms/mobile/';

export const DCMS: Project = {
  slug: 'dcms',
  title: 'Diagnostic Center Management System (DCMS)',
  shortTitle: 'DCMS',
  subtitle: 'including the CuraZen patient portal',
  ownership: 'Personal project, built independently',
  period: 'Jun 2026 – Present',
  links: {}, // github stays undefined until the repository is public
  parts: [
    {
      index: '(01)',
      title: 'DCMS: Backend & Staff Web Portal',
      summary:
        'Spring Boot REST backend and the Angular web portal used by reception, doctors, the laboratory, accounts and admin.',
      tint: 'blue',
      stats: [
        { value: '34', label: 'REST controllers' },
        { value: '6', label: 'user roles' },
      ],
      role: 'Solo developer',
      stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Angular'],
      images: [],
    },
    {
      index: '(02)',
      title: 'CuraZen Patient Portal',
      summary:
        'The patient-facing portal of DCMS, where patients book appointments and lab tests, track bookings and queue status, and download reports.',
      tint: 'peach',
      stats: [{ value: '48', label: 'Angular services across the web app' }],
      role: 'Solo developer',
      stack: ['Angular', 'TypeScript', 'REST API'],
      images: [
        {
          src: 'images/projects/dcms/curazen/curazen-landing.webp',
          alt: 'CuraZen patient portal landing page',
          device: 'desktop',
          label: 'Web',
        },
      ],
    },
    {
      index: '(03)',
      title: 'DCMS Mobile Apps (Android & Flutter)',
      summary:
        'Native Android app (Jetpack Compose) in Bangla and English, plus a cross-platform Flutter app, for patients and doctors.',
      tint: 'lavender',
      stats: [
        { value: '466', label: 'unit tests' },
        { value: '63', label: 'test classes (Android)' },
      ],
      role: 'Solo developer',
      stack: ['Jetpack Compose', 'Hilt', 'Retrofit', 'Flutter', 'Dart'],
      images: [
        { src: M + 'flutter-booking-confirmed.webp', alt: 'Booking confirmed screen in the Flutter app', device: 'phone', label: 'Flutter app' },
        { src: M + 'flutter-doctor-weekly-schedule.webp', alt: 'Doctor weekly schedule in the Flutter app', device: 'phone', label: 'Flutter app' },
      ],
    },
  ],
};

/** Case-study gallery: approved screenshots only (fictional demo data). */
export const DCMS_GALLERY: ProjectImage[] = [
  { src: 'images/projects/dcms/curazen/curazen-landing.webp', alt: 'CuraZen patient portal landing page', device: 'desktop', label: 'Web' },
  { src: M + 'flutter-booking-confirmed.webp', alt: 'Booking confirmed screen', device: 'phone', label: 'Flutter app' },
  { src: M + 'flutter-doctor-weekly-schedule.webp', alt: 'Doctor weekly schedule', device: 'phone', label: 'Flutter app' },
  { src: M + 'flutter-confirm-booking.webp', alt: 'Confirm booking screen', device: 'phone', label: 'Flutter app' },
  { src: M + 'flutter-lab-cart-checkout.webp', alt: 'Lab test cart and checkout', device: 'phone', label: 'Flutter app' },
  { src: M + 'mobile-home.webp', alt: 'Mobile app home screen', device: 'phone', label: 'Mobile App' },
  { src: M + 'mobile-doctor-list.webp', alt: 'Doctor list for booking an appointment', device: 'phone', label: 'Mobile App' },
  { src: M + 'mobile-doctor-profile-slots.webp', alt: 'Doctor profile with available slots', device: 'phone', label: 'Mobile App' },
  { src: M + 'mobile-lab-tests.webp', alt: 'Lab tests list', device: 'phone', label: 'Mobile App' },
];

export const DCMS_ROLES = ['Patient', 'Receptionist', 'Doctor', 'Lab Technician', 'Accountant', 'Admin'];

export const DCMS_MODULES = [
  'Appointments and OPD queue',
  'Lab tests and sample tracking',
  'Report approval and PDF reports',
  'Billing and inventory',
  'Audit log',
  'Printable queue tokens and QR codes',
];

export const DCMS_FACTS = [
  { value: '34', label: 'REST controllers' },
  { value: '33', label: 'JPA entities' },
  { value: '6', label: 'user roles' },
  { value: '48', label: 'Angular services' },
  { value: '466', label: 'Android unit tests' },
  { value: '63', label: 'test classes' },
];
