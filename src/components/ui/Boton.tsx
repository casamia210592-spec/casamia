import type { ButtonHTMLAttributes } from 'react'
import { Icono, type NombreIcono } from './Icono'

const VARIANTES = {
  primario: 'bg-oliva text-white hover:bg-oliva-oscuro disabled:bg-oliva-apagado',
  secundario: 'border border-oliva-borde bg-white text-oliva-oscuro hover:bg-oliva-claro disabled:opacity-60',
  suave: 'text-oliva-oscuro hover:bg-oliva-claro disabled:opacity-60',
  peligro: 'bg-peligro-medio text-white hover:bg-peligro disabled:opacity-50',
  peligroSuave: 'text-peligro hover:bg-peligro-claro disabled:opacity-60',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: keyof typeof VARIANTES
  icono?: NombreIcono
  chico?: boolean
}

export function Boton({ variante = 'primario', icono, chico, className = '', children, type = 'button', ...resto }: Props) {
  return (
    <button type={type} {...resto}
      className={`inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed ${
        chico ? 'min-h-11 rounded-xl px-4 text-sm' : 'min-h-12 rounded-2xl px-5 text-[15px]'
      } ${VARIANTES[variante]} ${className}`}>
      {icono && <Icono nombre={icono} className="size-[18px]" />}
      {children}
    </button>
  )
}
