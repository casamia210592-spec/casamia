import { useId, type InputHTMLAttributes } from 'react'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> & {
  etiqueta: string
  ayuda?: string
  alCambiar: (v: string) => void
}

export function Campo({ etiqueta, ayuda, alCambiar, className = '', ...resto }: Props) {
  const id = useId()
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-[13px] font-medium text-chocolate">{etiqueta}</label>
      <input id={id} {...resto} onChange={(e) => alCambiar(e.target.value)} aria-describedby={ayuda ? `${id}-a` : undefined}
        className="h-12 w-full rounded-xl border border-borde bg-white px-3.5 text-base font-light placeholder:text-chocolate-suave/70 focus:outline-2 focus:outline-offset-1 focus:outline-salvia disabled:bg-lino md:text-[15px]" />
      {ayuda && <span id={`${id}-a`} className="text-[13px] text-chocolate-suave">{ayuda}</span>}
    </div>
  )
}
