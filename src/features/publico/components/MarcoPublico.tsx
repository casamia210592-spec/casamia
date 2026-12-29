import type { ReactNode } from 'react'
import logo from '../../../assets/logo.png'
import { BotonIcono } from '../../../components/ui/BotonIcono'

export function MarcoPublico({ titulo, detalle, alVolver, children }: { titulo: string; detalle: string; alVolver?: () => void; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col gap-[22px] px-5 pt-5 pb-8">
      <div className="flex items-center gap-3.5">
        {alVolver && <BotonIcono icono="volver" etiqueta="Volver" className="bg-white" onClick={alVolver} />}
        <img src={logo} alt="" className="size-16 shrink-0 rounded-full" />
        <div className="flex flex-col">
          <span className="font-titulo text-xl font-light tracking-wide">{titulo}</span>
          <span className="text-[13px] text-chocolate-suave">{detalle}</span>
        </div>
      </div>
      {children}
    </main>
  )
}
