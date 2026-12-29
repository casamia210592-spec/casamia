import logotipo from '../../assets/marca/logotipo.svg'
import monograma from '../../assets/marca/monograma.svg'
import principal from '../../assets/marca/principal.svg'

const VERSIONES = {
  /** Con descriptor: siempre que "sala de uñas y cabello" se alcance a leer. */
  principal: { archivo: principal, proporcion: 'aspect-[1604/424]' },
  /** Sin descriptor: cuando el tamaño ya no deja leerlo. */
  logotipo: { archivo: logotipo, proporcion: 'aspect-[1604/280]' },
  /** Para espacios pequeños. */
  monograma: { archivo: monograma, proporcion: 'aspect-[369/647]' },
}

/** Logo oficial en un solo color: toma el del texto (`text-salvia`, `text-white`...). El tamaño va en `className`. */
export function Logo({ version, nombre, className = '' }: { version: keyof typeof VERSIONES; nombre: string; className?: string }) {
  const { archivo, proporcion } = VERSIONES[version]
  return (
    <span role="img" aria-label={nombre} style={{ maskImage: `url("${archivo}")` }}
      className={`block shrink-0 bg-current mask-contain mask-center mask-no-repeat ${proporcion} ${className}`} />
  )
}
