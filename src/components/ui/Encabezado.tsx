import type { ReactNode } from 'react'

export function Encabezado({ titulo, detalle, children }: { titulo: string; detalle?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1.5">
        <h1 className="font-titulo text-[28px] leading-tight font-light tracking-wide md:text-4xl">{titulo}</h1>
        <span aria-hidden="true" className="h-px w-12 bg-dorado" />
        {detalle && <p className="text-sm text-chocolate-suave first-letter:uppercase">{detalle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </div>
  )
}
