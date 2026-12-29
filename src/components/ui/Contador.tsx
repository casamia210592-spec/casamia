import { BotonIcono } from './BotonIcono'

export function Contador({ valor, alCambiar, minimo = 0, maximo = 9999, paso = 1, unidad = '', etiqueta, disabled }: {
  valor: number
  alCambiar: (v: number) => void
  minimo?: number
  maximo?: number
  paso?: number
  unidad?: string
  etiqueta: string
  disabled?: boolean
}) {
  return (
    <span role="group" aria-label={etiqueta} className="inline-flex items-center gap-1.5">
      <BotonIcono icono="menos" etiqueta={`Bajar ${etiqueta}`} disabled={disabled || valor <= minimo}
        onClick={() => alCambiar(Math.max(minimo, valor - paso))} />
      <span className="min-w-10 text-center font-titulo text-[28px] leading-none font-light" aria-live="polite">{valor}{unidad}</span>
      <BotonIcono icono="mas" etiqueta={`Subir ${etiqueta}`} disabled={disabled || valor >= maximo}
        onClick={() => alCambiar(Math.min(maximo, valor + paso))} />
    </span>
  )
}
