/**
 * Luz ambiente fixa atrás de todo o conteúdo: é o que o vidro do `Surface` deixa passar.
 *
 * As brasas só mudam o matiz, não clareiam: fora dos cards ficam um pouco abaixo da
 * luminância do fundo e, depois do `backdrop-saturate-150` do vidro, voltam a ela.
 * Assim o terracota em texto pequeno, que fica em ~4.6:1 sobre o fundo, não perde
 * contraste em nenhuma posição de rolagem. Se mudar estas cores, confira o contraste.
 */
const EMBER = 'hsl(14 60% 9%)'

const LIGHT = [
  `radial-gradient(ellipse 75vw 65vh at 100% 0%, ${EMBER}, transparent 70%)`,
  `radial-gradient(ellipse 65vw 60vh at 0% 100%, ${EMBER}, transparent 70%)`,
  'hsl(var(--background))',
].join(', ')

export function Ambient() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 reduce-transparency:hidden"
      style={{ background: LIGHT }}
    />
  )
}
