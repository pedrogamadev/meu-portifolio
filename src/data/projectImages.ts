const BASE = '/src/assets/projetos/'

const assets = import.meta.glob(
  '/src/assets/projetos/**/*.{png,jpg,jpeg,webp,gif,mp4,webm}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>

const IMAGE = /\.(png|jpe?g|webp)$/i

/** Imagens numeradas (1.png, 2.png…) da pasta do projeto, em ordem. */
export function getProjectImages(projectId: string): string[] {
  const prefix = `${BASE}${projectId}/`
  return Object.entries(assets)
    .filter(([path]) => path.startsWith(prefix) && IMAGE.test(path))
    .sort(([a], [b]) => {
      const numA = parseInt(a.split('/').pop()?.split('.')[0] ?? '0', 10)
      const numB = parseInt(b.split('/').pop()?.split('.')[0] ?? '0', 10)
      return numA - numB
    })
    .map(([, url]) => url)
}

/** URL de uma mídia de case. `src` é relativo a `src/assets/projetos/` (ex.: `semaforo-env/demo.gif`). */
export function getCaseAsset(src: string | undefined): string | undefined {
  return src ? assets[`${BASE}${src}`] : undefined
}
