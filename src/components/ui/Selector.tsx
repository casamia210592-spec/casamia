import { useId } from 'react'

export function Selector({ etiqueta, valor, alCambiar, opciones, vacio, oculta }: {
  etiqueta: string
  valor: string
  alCambiar: (v: string) => void
  opciones: { valor: string; texto: string }[]
  /** Texto de la opción sin valor. */
  vacio?: string
  /** Esconde la etiqueta visualmente (filtros). */
  oculta?: boolean
}) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className={oculta ? 'sr-only' : 'text-[13px] font-medium text-chocolate'}>{etiqueta}</label>
      <select id={id} value={valor} onChange={(e) => alCambiar(e.target.value)}
        className={`max-w-full border bg-white px-3.5 text-base md:text-[15px] ${
          oculta ? 'h-11 rounded-full border-salvia-borde' : 'h-12 w-full rounded-xl border-borde'}`}>
        {vacio !== undefined && <option value="">{vacio}</option>}
        {opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
      </select>
    </div>
  )
}
