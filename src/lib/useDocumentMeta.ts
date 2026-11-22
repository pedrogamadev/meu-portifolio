import { useEffect } from 'react'

function getDescriptionTag(): HTMLMetaElement {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = 'description'
    document.head.appendChild(tag)
  }
  return tag
}

/**
 * Define `document.title` e a meta description enquanto o componente estiver montado
 * e restaura os valores anteriores ao desmontar.
 */
export function useDocumentMeta(title?: string, description?: string) {
  useEffect(() => {
    if (!title && !description) return

    const tag = getDescriptionTag()
    const previousTitle = document.title
    const previousDescription = tag.content

    if (title) document.title = title
    if (description) tag.content = description

    return () => {
      document.title = previousTitle
      tag.content = previousDescription
    }
  }, [title, description])
}
