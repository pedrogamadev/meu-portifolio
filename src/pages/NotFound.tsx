import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useDocumentMeta } from '@/lib/useDocumentMeta'

const copy = {
  pt: {
    label: 'Erro 404',
    title: 'Página não encontrada',
    text: 'O endereço que você abriu não existe ou foi removido.',
    back: 'Voltar para a página inicial',
    meta: 'Página não encontrada · Pedro Gama',
  },
  en: {
    label: 'Error 404',
    title: 'Page not found',
    text: 'The address you opened does not exist or was removed.',
    back: 'Back to the home page',
    meta: 'Page not found · Pedro Gama',
  },
}

export function NotFound() {
  const { language } = useLanguage()
  const t = copy[language]
  useDocumentMeta(t.meta)

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
      <div className="max-w-md text-center space-y-5">
        <p className="text-primary font-mono text-xs tracking-widest uppercase">{t.label}</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{t.title}</h1>
        <p className="text-muted-foreground leading-relaxed">{t.text}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full border border-primary text-primary font-mono text-xs uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft size={14} />
          {t.back}
        </Link>
      </div>
    </main>
  )
}
