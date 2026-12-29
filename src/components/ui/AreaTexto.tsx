import { useId, type TextareaHTMLAttributes } from 'react'

type Props = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> & { etiqueta: string; alCambiar: (v: string) => void }

export function AreaTexto({ etiqueta, alCambiar, ...resto }: Props) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-medium text-chocolate">{etiqueta}</label>
      <textarea id={id} {...resto} onChange={(e) => alCambiar(e.target.value)}
        className="min-h-24 w-full resize-y rounded-xl border border-borde bg-white px-3.5 py-3 text-base leading-normal font-light placeholder:text-chocolate-suave/70 focus:outline-2 focus:outline-offset-1 focus:outline-salvia md:text-[15px]" />
    </div>
  )
}
