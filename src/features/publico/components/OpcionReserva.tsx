import type { ReactNode } from 'react'

export function OpcionReserva({ activa, alElegir, titulo, detalle, izquierda, derecha }: {
  activa: boolean
  alElegir: () => void
  titulo: string
  detalle?: string | null
  izquierda?: ReactNode
  derecha?: ReactNode
}) {
  return (
    <button type="button" aria-pressed={activa} onClick={alElegir}
      className={`flex min-h-16 w-full items-center gap-3.5 rounded-2xl border bg-white p-4 text-left text-[15px] ${activa ? 'border-oliva ring-1 ring-oliva' : 'border-lino hover:border-oliva-borde'}`}>
      <span aria-hidden="true" className={`flex size-[22px] shrink-0 items-center justify-center rounded-full border-[1.5px] ${activa ? 'border-oliva' : 'border-oliva-borde'}`}>
        {activa && <span className="size-3 rounded-full bg-oliva" />}
      </span>
      {izquierda}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-medium">{titulo}</span>
        {detalle && <span className="text-[13px] text-gris">{detalle}</span>}
      </span>
      {derecha}
    </button>
  )
}
