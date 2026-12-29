export type Opcion<T> = { valor: T; texto: string; detalle?: string | number }

type Props<T> = {
  opciones: Opcion<T>[]
  /** Un valor, o una lista si se pueden elegir varias. */
  valor: T | T[] | null
  alElegir: (v: T) => void
  etiqueta: string
}

export function Pastillas<T extends string | number>({ opciones, valor, alElegir, etiqueta }: Props<T>) {
  return (
    <div role="group" aria-label={etiqueta} className="flex flex-wrap gap-2">
      {opciones.map((o) => {
        const activa = Array.isArray(valor) ? valor.includes(o.valor) : valor === o.valor
        return (
          <button key={o.valor} type="button" aria-pressed={activa} onClick={() => alElegir(o.valor)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-left text-sm transition-colors ${
              activa ? 'border-salvia bg-salvia font-medium text-white' : 'border-salvia-borde bg-white text-chocolate hover:bg-lino'
            }`}>
            {o.texto}
            {o.detalle !== undefined && <span className={`text-[13px] ${activa ? 'text-white' : 'text-chocolate-suave'}`}>{o.detalle}</span>}
          </button>
        )
      })}
    </div>
  )
}
