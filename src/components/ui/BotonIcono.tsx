import type { ButtonHTMLAttributes } from 'react'
import { Icono, type NombreIcono } from './Icono'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { icono: NombreIcono; etiqueta: string }

export function BotonIcono({ icono, etiqueta, className = 'bg-lino text-chocolate', ...resto }: Props) {
  return (
    <button type="button" aria-label={etiqueta} title={etiqueta} {...resto}
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-salvia-claro disabled:cursor-not-allowed disabled:opacity-50 ${className}`}>
      <Icono nombre={icono} />
    </button>
  )
}
