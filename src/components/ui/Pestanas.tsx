type Props<T extends string> = {
  opciones: { valor: T; texto: string }[]
  valor: T
  alElegir: (v: T) => void
}

export function Pestanas<T extends string>({ opciones, valor, alElegir }: Props<T>) {
  return (
    <div role="tablist" className="flex shrink-0 gap-1 overflow-x-auto border-b border-lino">
      {opciones.map((o) => (
        <button key={o.valor} role="tab" type="button" aria-selected={valor === o.valor} onClick={() => alElegir(o.valor)}
          className={`min-h-12 border-b-2 px-4 text-[14.5px] whitespace-nowrap ${
            valor === o.valor ? 'border-oliva font-medium text-tinta' : 'border-transparent text-gris hover:text-tinta'
          }`}>
          {o.texto}
        </button>
      ))}
    </div>
  )
}
