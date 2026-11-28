import { toMonthIndex, type DateSpan } from '../lib/date'

export interface ExperienceEntry {
  role: string
  company: string
  companyDetail?: string
  start: DateSpan
  end: DateSpan | null
  bullets: string[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface Certification {
  title: string
  issuer: string
  date: string
  url?: string
}

export const contact = {
  name: 'Josh Ivan C. Lanuevo',
  title: 'Full Stack Developer',
  location: 'Mandaluyong City, Philippines',
  phone: '+63 921 457 7200',
  email: 'joshlanuevo11@gmail.com',
  linkedin: 'https://www.linkedin.com/in/josh-i-3802ab287/',
  github: 'https://github.com/joshlanuevo',
}

export function getSummary(yearsOfExperience: number) {
  return `Full Stack Developer with ${yearsOfExperience}+ years building production systems end to end — Node.js and Express on AWS Lambda, Vue.js and React on the front end. At Pinoy Online Travel Biz I designed and built the B2C booking platform that runs the company's direct travel sales — ~60 bookings a month, ₱20M+ in confirmed value — migrated legacy PHP infrastructure to serverless Node.js, and maintained LakbayHub, the company's B2B portal serving 73 partner agencies. Previously spent two years in mobile development (Kotlin, Jetpack Compose, Flutter), shipping features for live Play Store apps.`
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Full Stack Developer',
    company: 'Pinoy Online Travel Biz',
    companyDetail: 'Travel technology company · Part-time Mar–May 2025, full-time from May 2025',
    start: { year: 2025, month: 3 },
    end: { year: 2026, month: 9 },
    bullets: [
      "Designed and built the company's B2C booking platform end to end — reservation, payment processing, and confirmation — replacing an entirely manual workflow; handling ~60 bookings/month (423 total, ₱20M+ confirmed value) across 14 destinations for 70+ booking agents",
      'Migrated legacy PHP modules to Node.js on AWS Lambda, moving core booking logic to a serverless architecture and cutting the maintenance burden of the legacy stack',
      "Built white-label partner booking sites with per-client branding and configuration, supporting a network of 73 partner agencies on LakbayHub, the company's B2B travel portal",
      'Integrated QuickBooks for automated accounting, eliminating manual entry of bookings, payments, and refunds across every transaction the platform processed',
      'Implemented TOTP-based two-factor authentication (Google2FA) across platform logins, hardening accounts that handle live booking and payment data',
      'Built a Sales Reports API giving internal teams revenue tracking and booking insights previously assembled by hand, plus a Promos API serving promotional offers platform-wide',
      'Shipped a customizable voucher generation system using TinyMCE, letting staff produce branded travel vouchers without developer involvement',
    ],
  },
  {
    role: 'Software Engineer (Contract)',
    company: 'Confidential Client — Mobile Gaming',
    companyDetail: 'Concurrent part-time engagement alongside the role above',
    start: { year: 2025, month: 9 },
    end: { year: 2026, month: 6 },
    bullets: [
      'Built and reskinned game interfaces in TypeScript, Phaser, and Flutter, customizing assets, themes, and UI components to client branding across repeated reskin iterations on a shared, reusable component structure',
    ],
  },
  {
    role: 'Android Developer',
    company: 'Squadzip',
    companyDetail: 'Makati, Philippines · Field operations app on Google Play',
    start: { year: 2024, month: 8 },
    end: { year: 2025, month: 5 },
    bullets: [
      'Shipped Trails Phase 2 — real-time route recording for field users — with a full offline-first architecture that keeps tracking reliable with no network connection and syncs on reconnect',
      'Built role-based access control governing UI visibility and permissions across the user hierarchy',
      'Extended existing feature systems and resolved defects across the app to improve stability',
    ],
  },
  {
    role: 'Android Developer',
    company: 'Live700 Software Inc.',
    companyDetail: 'Makati, Philippines · XinChat messaging app on Google Play',
    start: { year: 2023, month: 9 },
    end: { year: 2024, month: 10 },
    bullets: [
      'Integrated real-time push notifications via Jiguang (JPush) for message and activity alerts',
      'Consumed and integrated REST APIs for messaging, authentication, and data sync; rebuilt UI components to modernize the chat experience',
      "Added multi-language localization to widen the app's addressable user base",
      "Extended through Oct 2024 at management's request to develop the Flutter version of the app, migrating it from native Android alongside the development team",
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Sparklestar International Corporation',
    companyDetail: 'Internship',
    start: { year: 2023, month: 8 },
    end: { year: 2023, month: 9 },
    bullets: [
      'Resolved UI defects in the company dashboard using ReactJS and TypeScript, collaborating with the team to test and validate fixes',
    ],
  },
]

export const earliestExperienceStart: DateSpan = experience.reduce((earliest, job) =>
  toMonthIndex(job.start) < toMonthIndex(earliest) ? job.start : earliest,
  experience[0].start,
)

export const skills: SkillGroup[] = [
  {
    category: 'Backend',
    items: ['PHP (CodeIgniter 4)', 'Node.js', 'Express.js', 'AWS Lambda', 'Serverless Architecture', 'REST APIs', 'QuickBooks API', 'Google2FA', 'Twilio'],
  },
  {
    category: 'Frontend',
    items: ['Vue 3 (Pinia, Vite)', 'ReactJS', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    category: 'Databases & Storage',
    items: ['MySQL / MariaDB', 'Redis', 'Firebase / Firestore', 'Meilisearch', 'Room'],
  },
  {
    category: 'Mobile',
    items: ['Kotlin', 'Jetpack Compose', 'Flutter', 'Dart', 'MVVM', 'Clean Architecture', 'Android SDK', 'Coroutines', 'Retrofit'],
  },
  {
    category: 'Tools & Testing',
    items: ['Docker', 'Docker Compose', 'Nginx', 'Git', 'GitHub', 'Postman', 'Figma', 'TinyMCE'],
  },
]

export const certifications: Certification[] = [
  {
    title: 'To-Do App with Jetpack Compose MVVM – Android Development',
    issuer: 'Udemy',
    date: 'February 2025',
    url: 'https://udemy.com/certificate/UC-1aca05d1-4273-4b4a-ac3c-6ad28225d690/',
  },
  {
    title: 'Clean Architecture & SOLID Principles for Android in Kotlin',
    issuer: 'Udemy',
    date: 'January 2025',
    url: 'https://udemy.com/certificate/UC-a26f1a35-4fa2-4887-9e87-438da58a8479/',
  },
  {
    title: 'React, NodeJS, Express & MongoDB – The MERN Full Stack Guide',
    issuer: 'Udemy',
    date: 'August 2022',
    url: 'https://udemy.com/certificate/UC-10a169e1-7eaf-41ba-8dbc-190555d959d8/',
  },
]

export const education = {
  degree: 'Bachelor of Science in Computer Engineering',
  school: 'Rizal Technological University · Mandaluyong',
  period: '2019 – 2023',
}
