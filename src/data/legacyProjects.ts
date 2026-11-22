// PROVISÓRIO: adapta os cases ao formato antigo de projeto enquanto a seção Projects
// não é substituída pelos componentes de case. Será removido na fase das seções da home.
import { getPublishedCases } from './cases'
import type { Case } from './cases'

type Language = 'pt' | 'en'

export interface Project {
  id: string
  title: string
  context: string
  description: string
  status?: string
  tags: string[]
  url?: string
}

function toLegacyProject(c: Case, language: Language): Project {
  return {
    id: c.id,
    title: c.title,
    context: c.status[language],
    description: c.tagline[language],
    status: c.status[language],
    tags: c.stack,
    url: c.links?.url,
  }
}

export function getLegacyProjects(language: Language): Project[] {
  return getPublishedCases().map(c => toLegacyProject(c, language))
}
