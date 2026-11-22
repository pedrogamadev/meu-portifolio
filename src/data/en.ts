import { Globe, LayoutTemplate, Zap, Layers } from 'lucide-react'
import type { Experience } from './pt'

export const personalInfo = {
  name: "Pedro Humberto Gama de Medeiros",
  role: "Full Stack Developer",
  shortBio: "Full stack developer who enjoys creating well-thought-out web applications with organized code and clear experiences for users.",
  about: "I'm Pedro Gama, a full stack developer in Natal/RN (Brazil), focusing on modern web applications using React, TypeScript, Node.js, Prisma, and PostgreSQL.\n\nI like to work beyond the screen: understanding business rules, structuring the database, building APIs, caring for the user experience, and delivering solutions that are easy to maintain, performant, and ready for production.",
  email: "pedrohumbertody@gmail.com",
  github: "https://github.com/pedrogamadev",
  linkedin: "https://www.linkedin.com/in/pedro-humberto-59719429a",
  whatsapp: "https://wa.me/5584991926432",
  instagram: "https://instagram.com/pedro_humbertoo"
}

export const highlights = [
  { id: 1, title: "Modern Web Apps", icon: Globe },
  { id: 2, title: "Performance Focus", icon: Zap },
  { id: 3, title: "Organized Code", icon: Layers },
  { id: 4, title: "Continuous Learning", icon: LayoutTemplate }
]

export const stacks = [
  {
    category: "Front-end",
    items: [
      { name: "React", logo: "https://skillicons.dev/icons?i=react", role: "UI Library" },
      { name: "TypeScript", logo: "https://skillicons.dev/icons?i=ts", role: "Strong Typing" },
      { name: "JavaScript", logo: "https://skillicons.dev/icons?i=js", role: "Core Language" },
      { name: "Tailwind CSS", logo: "https://skillicons.dev/icons?i=tailwind", role: "Utility Styling" }
    ]
  },
  {
    category: "Back-end & DB",
    items: [
      { name: "Node.js", logo: "https://skillicons.dev/icons?i=nodejs", role: "Backend Runtime" },
      { name: "Prisma ORM", logo: "https://skillicons.dev/icons?i=prisma", role: "Data Access" },
      { name: "PostgreSQL", logo: "https://skillicons.dev/icons?i=postgres", role: "Relational DB" },
      { name: "REST APIs", logo: "https://skillicons.dev/icons?i=postman", role: "Integration" }
    ]
  },
  {
    category: "Tools & Deploy",
    items: [
      { name: "Git", logo: "https://skillicons.dev/icons?i=git", role: "Version Control" },
      { name: "GitHub", logo: "https://skillicons.dev/icons?i=github", role: "Collaboration" },
      { name: "Vercel", logo: "https://skillicons.dev/icons?i=vercel", role: "Deploy & Cloud" },
      { name: "Render", logo: "/render-white.svg", role: "Hosting Services" }
    ]
  }
]


export const experience: Experience[] = [
  {
    id: 1,
    type: "current",
    role: "Full Stack Developer Intern",
    company: "State Secretariat of Education, Sport and Leisure of Rio Grande do Norte",
    period: "Sep/2025 — Present",
    description: "Working on the development and maintenance of internal web systems. Daily work involves building interfaces, integrating and structuring APIs, database modeling, and creating dashboards, ensuring continuous fixes and improvements for department demands."
  },
  {
    id: 5,
    type: "past",
    published: false,
    role: "Full Stack Developer",
    company: "CMV Atacado · makeup distributor",
    period: "PREENCHER — Aug/2026",
    description: "PREENCHER"
  },
  {
    id: 2,
    type: "parallel",
    role: "Independent Full Stack Developer",
    company: "Arabella.dev — Web projects and custom systems",
    period: "2025 — Present",
    description: "Development of landing pages, portfolios, administrative systems, and web solutions for real clients. Work across the full project cycle: understanding the need, building the interface, integrating with backend, database, deploy, and maintenance. Practical experience that strengthens my ability to turn business problems into functional, well-structured digital products ready for use."
  },
  {
    id: 3,
    type: "business",
    role: "Founder / Manager",
    company: "Own Supplement Store",
    period: "2023 — 2025",
    description: "Fully responsible for management, operation, and sales of the business. This entrepreneurial experience developed a strong pragmatic vision on what really matters in a product and how to organize efficient commercial routines."
  },
  {
    id: 4,
    type: "previous",
    role: "Salesperson",
    company: "Seu Natural",
    period: "Until Feb/2025",
    description: "Direct action on the front line of customer service and commercial routine. Fundamental experience for developing clear communication, negotiation, and agility in solving real customer problems."
  }
]
