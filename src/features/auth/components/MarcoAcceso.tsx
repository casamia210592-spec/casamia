import type { ReactNode } from 'react'
import logo from '../../../assets/logo.png'
import { useNegocioPublico } from '../../publico/hooks/useNegocioPublico'

/** Pantalla partida del ingreso: marca a la izquierda, formulario a la derecha. */
export function MarcoAcceso({ titulo, detalle, children }: { titulo: string; detalle: string; children: ReactNode }) {
  const { datos: negocio } = useNegocioPublico()
  return (
    <main className="grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-2 lg:grid-rows-1">
      <div className="relative flex flex-col items-center justify-center gap-5 overflow-hidden bg-oliva-claro px-6 py-10 text-oliva-oscuro lg:gap-7 lg:p-16">
        <span aria-hidden="true" className="absolute -top-44 -left-40 size-[520px] rounded-full border border-oliva/35" />
        <span aria-hidden="true" className="absolute -right-20 -bottom-24 size-[300px] rounded-full bg-oliva/10" />
        <img src={logo} alt={negocio?.nombre ?? 'Casa Mía'} className="relative size-32 rounded-full shadow-xl shadow-oliva-oscuro/25 md:size-44 lg:size-[280px]" />
        <p className="relative min-h-7 text-center font-titulo text-lg font-light tracking-widest lg:text-xl">{negocio?.eslogan}</p>
      </div>
      <div className="flex items-center justify-center px-6 py-10 lg:py-14">
        <div className="flex w-full max-w-[400px] flex-col gap-[22px]">
          <div className="flex flex-col gap-2">
            <h1 className="font-titulo text-4xl font-light tracking-wide md:text-[40px]">{titulo}</h1>
            <p className="text-base text-gris md:text-[15px]">{detalle}</p>
          </div>
          {children}
        </div>
      </div>
    </main>
  )
}
