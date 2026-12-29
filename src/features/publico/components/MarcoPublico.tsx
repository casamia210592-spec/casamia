import type { ReactNode } from 'react'
import { BotonIcono } from '../../../components/ui/BotonIcono'
import { Logo } from '../../../components/ui/Logo'

export function MarcoPublico({ titulo, detalle, alVolver, children }: { titulo: string; detalle: string; alVolver?: () => void; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col gap-[22px] px-5 pt-9 pb-8">
      <Logo version="principal" nombre={detalle || 'Casa Mía'} className="mb-3 w-56 self-center text-salvia" />
      <div className="flex items-center gap-3.5">
        {alVolver && <BotonIcono icono="volver" etiqueta="Volver" className="bg-white" onClick={alVolver} />}
        <div className="flex flex-col">
          <span className="font-titulo text-xl font-light">{titulo}</span>
          <span className="text-[13px] text-chocolate-suave">{detalle}</span>
        </div>
      </div>
      {children}
    </main>
  )
}
