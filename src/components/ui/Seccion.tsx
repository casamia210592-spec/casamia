import type { ReactNode } from 'react'

/** Bloque con título pequeño dentro de un panel o formulario. */
export function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-[12.5px] font-medium tracking-wider text-chocolate-suave uppercase">{titulo}</h3>
      {children}
    </section>
  )
}
