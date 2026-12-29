import type { ReactNode } from 'react'
import { Icono, type NombreIcono } from './Icono'

export function Indicador({ valor, texto, icono }: { valor: ReactNode; texto: string; icono?: NombreIcono }) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-2.5 rounded-2xl bg-white p-[18px] shadow-tarjeta md:p-5 2xl:flex-row 2xl:items-center 2xl:gap-4 2xl:p-6">
      {icono && (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-dorado-claro text-dorado-oscuro 2xl:size-14">
          <Icono nombre={icono} className="size-5 2xl:size-6" />
        </span>
      )}
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="font-titulo text-[26px] leading-none font-light md:text-[32px]">{valor}</span>
        <span className="text-[13px] text-chocolate-suave">{texto}</span>
      </div>
    </div>
  )
}
