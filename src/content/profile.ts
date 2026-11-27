// Single source of truth for everything the page says about Fred.
// Strings wrapped in [square brackets] are placeholders and render visibly marked.

export type Layer = 'frontend' | 'backend' | 'data'

export interface ExperienceEntry {
  period: string
  role: string
  place: string
  layers: Layer[]
  /** One sentence on what the role was (two at most), shown under the company line. */
  summary?: string
  /** Marks a turning point in the path (e.g. the retraining that started the dev career). */
  milestone?: string
}

export interface Profile {
  name: string
  role: string
  status: string
  availability: string
  /** Address the Contact chapter's main button mails, or null while it hasn't been chosen. */
  email: string | null
  /** Path to the CV PDF under /public, or null while it hasn't been added. */
  cvUrl: string | null
  links: { linkedin: string | null; github: string | null }
  stack: Record<Layer, string[]>
  experience: ExperienceEntry[]
}

export const profile: Profile = {
  name: 'Fred Lehing',
  role: 'Full-stack developer',
  status: 'Intern at BCS Koolitus',
  availability: 'open to junior roles',
  email: 'lehingfred@gmail.com',
  cvUrl: '/cv/Fred_Lehing_CV_ENG.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/fredlehing/',
    github: 'https://github.com/FredLehing',
  },
  // The hero flattens these in key order, so backend leads. Only the core of the CV's stack;
  // the full list lives in the CV itself.
  stack: {
    backend: ['Java', 'Spring Boot', 'Spring AI'],
    data: ['PostgreSQL'],
    frontend: ['Vue', 'TypeScript'],
  },
  // Non-engineering roles have empty `layers` and show no stack chips.
  experience: [
    {
      period: '2026 —',
      role: 'Junior Software Developer Intern',
      place: 'BCS Koolitus AS · Tallinn',
      layers: ['frontend', 'backend', 'data'],
      summary:
        'Building a greenfield website in a team of three interns: 10+ REST endpoints in Java, Spring Boot and PostgreSQL with JWT and 6 user roles, plus a Vue 3 and TypeScript frontend. Spec-first and AI-assisted, with Spring AI features that turn curriculum PDFs into course descriptions.',
    },
    {
      period: '2026',
      role: 'Junior AI Full-Stack Developer micro-qualification',
      place: 'Vali IT! · Tallinn',
      layers: [],
      milestone: 'Career change',
      summary:
        'An intensive program in Java, Spring, Vue and PostgreSQL, ending in a group project I led.',
    },
    {
      period: '2024 — 2026',
      role: 'Senior Content Operations Specialist',
      place: 'Sportradar AG · Tallinn',
      layers: [],
      summary:
        "Co-led cross-team projects across 8 internal teams and 3 products, with shared product ownership of coverage. Oversaw readiness for 7 Grand Slams and the 2025 Women's Rugby World Cup, and built KPI frameworks that improved on-time delivery.",
    },
    {
      period: '2022 — 2024',
      role: 'Amazon Listing Manager',
      place: 'NoCry OÜ · Tallinn',
      layers: [],
      summary:
        'Managed 50+ listings across four Amazon markets and held the #1 Best Seller badge in 3 PPE categories. Helped launch 8 multi-variant products.',
    },
    {
      period: '2018 — 2022',
      role: 'Assistant Store Manager',
      place: 'Sportland Eesti AS · Tallinn',
      layers: [],
      summary:
        "Promoted from cashier to assistant store manager in 2.5 years. Handled daily operations, staff training and the store's e-shop orders.",
    },
  ],
}

export const isPlaceholder = (text: string): boolean => /\[[^\]]+\]/.test(text)
