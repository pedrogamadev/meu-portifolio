// PROVISÓRIO: adapta os cases ao formato antigo de projeto enquanto Projects e ProjectDetail
// não são substituídos pelos componentes de case. Será removido na fase de componentes.
import { getCase, getPublishedCases } from './cases'
import type { Case } from './cases'

type Language = 'pt' | 'en'

export interface Project {
  id: string
  title: string
  context: string
  description: string
  longDescription?: string
  subtitle?: string
  status?: string
  tags: string[]
  url?: string
  github?: string
  audience?: string
  viableFor?: string
  acknowledgments?: { name: string; github: string; text: string }
}

function toLegacyProject(c: Case, language: Language): Project {
  return {
    id: c.id,
    title: c.title,
    context: c.status[language],
    description: c.tagline[language],
    longDescription: c.deepDive?.[language],
    status: c.status[language],
    tags: c.stack,
    url: c.links?.url,
    github: c.links?.github,
    acknowledgments: c.acknowledgments && {
      name: c.acknowledgments.name,
      github: c.acknowledgments.github,
      text: c.acknowledgments.text[language],
    },
  }
}

export function getLegacyProjects(language: Language): Project[] {
  return getPublishedCases().map(c => toLegacyProject(c, language))
}

export function getLegacyProject(id: string | undefined, language: Language): Project | undefined {
  const c = getCase(id)
  return c && toLegacyProject(c, language)
}
