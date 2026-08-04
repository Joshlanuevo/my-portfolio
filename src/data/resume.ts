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
}

export const contact = {
  name: 'Josh Ivan C. Lanuevo',
  title: 'Full Stack Developer',
  phone: '0921 457 7200',
  email: 'joshlanuevo11@gmail.com',
  linkedin: 'https://www.linkedin.com/in/josh-i-3802ab287/',
  github: 'https://github.com/joshlanuevo',
}

export function getSummary(yearsOfExperience: number) {
  return `Full Stack Developer with ${yearsOfExperience}+ years of experience across mobile and web, specializing in native Android development (Kotlin, Jetpack Compose, MVVM, Clean Architecture) and end-to-end web systems (Node.js, Express, AWS Lambda, Vue.js, ReactJS). Shipped and maintained features for live Play Store apps (Squadzip, XinChat), including offline-first architectures, real-time push notifications, and role-based access systems. Currently building full-stack booking and partner-management systems, migrating legacy PHP infrastructure to serverless Node.js.`
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Full Stack Developer',
    company: 'Pinoy Online Travel Biz',
    companyDetail: 'B2B Travel Portal Solution Provider in the Philippines',
    start: { year: 2025, month: 5 },
    end: null,
    bullets: [
      'Built a full end-to-end automated booking system covering reservation, payment processing, and booking confirmation — replacing a previously manual workflow',
      'Developed and launched white-label partner booking sites with customizable branding and configuration per client',
      'Implemented a Promos API to manage and serve promotional offers across the platform',
      'Built a Sales Reports API providing business insights and revenue tracking for internal teams',
      'Developed a voucher generation system using TinyMCE for rich-text, customizable travel vouchers',
      'Integrated QuickBooks into the platform for automated accounting and financial record-keeping, eliminating manual entry for bookings, payments, and refunds',
      'Maintained and improved existing systems to ensure platform stability and performance',
    ],
  },
  {
    role: 'Full Stack Developer (Part-time)',
    company: 'Pinoy Online Travel Biz',
    start: { year: 2025, month: 3 },
    end: { year: 2025, month: 5 },
    bullets: [
      'Migrated 2 legacy PHP modules to Node.js using AWS Lambda serverless architecture, improving scalability and maintainability',
      'Integrated migrated modules into the frontend UI for seamless end-to-end functionality',
    ],
  },
  {
    role: 'Software Engineer (Contract, Concurrent)',
    company: 'Confidential Client',
    companyDetail: 'Part-time contract engagement alongside the Full Stack Developer role above',
    start: { year: 2025, month: 9 },
    end: { year: 2026, month: 6 },
    bullets: [
      'Developed and reskinned game interfaces for a confidential client using TypeScript and Phaser',
      'Customized visual assets, themes, and UI components to match client branding requirements',
      'Maintained clean and reusable code structure to support ongoing reskin iterations',
    ],
  },
  {
    role: 'Android App Developer',
    company: 'Squadzip',
    companyDetail: 'Makati, National Capital Region, Philippines',
    start: { year: 2024, month: 8 },
    end: { year: 2025, month: 5 },
    bullets: [
      'Implemented Trails Phase 2 feature — enabling real-time route recording for travelling users with full offline support',
      'Developed user hierarchy functionality, managing UI visibility and access control based on user roles and permission levels',
      'Integrated offline-first architecture to ensure trail recording reliability without an active internet connection',
      'Fixed and resolved bugs across the app to maintain stability and improve overall user experience',
      'Collaborated on feature continuations, extending existing systems with new functionality',
    ],
  },
  {
    role: 'Android App Developer',
    company: 'Live700 Software Inc.',
    companyDetail: 'Makati, National Capital Region, Philippines',
    start: { year: 2023, month: 9 },
    end: { year: 2024, month: 10 },
    bullets: [
      'Integrated push notifications using Jiguang (JPush) to deliver real-time alerts to users',
      "Implemented and improved UI components to enhance the chat experience and modernize the app's interface",
      'Consumed and integrated REST APIs for core chat functionalities such as messaging, user authentication, and data sync',
      'Added locale/language translations to support multiple languages for a wider user base',
      'Fixed bugs and maintained the codebase to ensure app stability across Android versions',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Sparklestar International Corporation',
    companyDetail: 'Internship · Sampaloc, Manila',
    start: { year: 2023, month: 8 },
    end: { year: 2023, month: 9 },
    bullets: [
      'Fixed UI bugs in the company dashboard using ReactJS and TypeScript',
      'Identified and resolved frontend issues to improve dashboard stability and user experience',
      'Collaborated with the development team to test and validate bug fixes',
    ],
  },
]

export const earliestExperienceStart: DateSpan = experience.reduce((earliest, job) =>
  toMonthIndex(job.start) < toMonthIndex(earliest) ? job.start : earliest,
  experience[0].start,
)

export const skills: SkillGroup[] = [
  {
    category: 'Mobile',
    items: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Clean Architecture', 'Android SDK', 'Coroutines', 'Retrofit'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'PHP', 'CodeIgniter', 'AWS Lambda', 'REST APIs', 'Serverless Architecture', 'QuickBooks Integration'],
  },
  {
    category: 'Frontend',
    items: ['Vue.js', 'ReactJS', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Tools & Others',
    items: ['Git', 'GitHub', 'Jiguang (JPush)', 'TinyMCE', 'Phaser', 'Postman', 'Figma'],
  },
]

export const certifications: Certification[] = [
  { title: 'To-Do App with Jetpack Compose MVVM – Android Development', issuer: 'Udemy', date: 'February 2025' },
  { title: 'Clean Architecture & SOLID Principles for Android in Kotlin', issuer: 'Udemy', date: 'January 2025' },
  { title: 'React, NodeJS, Express & MongoDB – The MERN Full Stack Guide', issuer: 'Udemy', date: 'August 2022' },
]

export const education = {
  degree: 'Bachelor of Science in Computer Engineering',
  school: 'Rizal Technological University · Mandaluyong',
  period: 'August 2019 – August 2023',
}
