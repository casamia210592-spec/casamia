type Props<T extends string> = {
  opciones: { valor: T; texto: string }[]
  valor: T
  alElegir: (v: T) => void
  etiqueta: string
}

export function Segmentos<T extends string>({ opciones, valor, alElegir, etiqueta }: Props<T>) {
  return (
    <div role="group" aria-label={etiqueta} className="inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full bg-linea p-1">
      {opciones.map((o) => (
        <button key={o.valor} type="button" aria-pressed={valor === o.valor} onClick={() => alElegir(o.valor)}
          className={`min-h-11 rounded-full px-4 text-sm whitespace-nowrap md:min-h-[38px] ${
            valor === o.valor ? 'bg-white font-medium text-chocolate shadow-sm' : 'text-chocolate'
          }`}>
          {o.texto}
        </button>
      ))}
    </div>
  )
}
