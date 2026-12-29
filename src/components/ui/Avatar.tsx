import { iniciales } from '../../lib/formato'

const TAMANOS = { chico: 'size-[34px] text-xs', medio: 'size-11 text-[15px]', grande: 'size-16 text-2xl md:size-[76px]' }
const TONOS = { claro: 'bg-salvia-claro text-salvia-oscuro', blanco: 'bg-white text-salvia-oscuro', fuerte: 'bg-salvia text-white' }

export function Avatar({ nombre, tamano = 'medio', tono = 'claro' }: {
  nombre: string
  tamano?: keyof typeof TAMANOS
  tono?: keyof typeof TONOS
}) {
  return (
    <span aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-titulo tracking-wider ${TAMANOS[tamano]} ${TONOS[tono]}`}>
      {iniciales(nombre)}
    </span>
  )
}
