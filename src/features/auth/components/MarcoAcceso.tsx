import type { ReactNode } from 'react'
import { Logo } from '../../../components/ui/Logo'
import { useNegocioPublico } from '../../publico/hooks/useNegocioPublico'

/** Pantalla partida del ingreso: marca a la izquierda, formulario a la derecha. */
export function MarcoAcceso({ titulo, detalle, children }: { titulo: string; detalle: string; children: ReactNode }) {
  const { datos: negocio } = useNegocioPublico()
  return (
    <main className="grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-2 lg:grid-rows-1">
      <div className="relative flex flex-col items-center justify-center gap-5 overflow-hidden bg-salvia px-6 py-12 text-white lg:gap-7 lg:p-16">
        <span aria-hidden="true" className="absolute -top-52 -left-52 hidden size-[440px] rounded-full border border-white/25 lg:block" />
        <span aria-hidden="true" className="absolute -right-24 -bottom-32 hidden size-[300px] rounded-full bg-white/8 lg:block" />
        <Logo version="principal" nombre={negocio?.nombre ?? 'Casa Mía'} className="w-64 md:w-80 lg:mb-3 lg:w-[400px]" />
        <span aria-hidden="true" className="relative h-px w-16 bg-lino/60" />
        <p className="relative min-h-7 text-center max-w-md font-titulo text-xl font-light lg:text-2xl">{negocio?.eslogan}</p>
      </div>
      <div className="flex items-center justify-center px-6 py-10 lg:py-14">
        <div className="flex w-full max-w-[400px] flex-col gap-[22px]">
          <div className="flex flex-col gap-2">
            <h1 className="font-titulo text-4xl font-light md:text-[40px]">{titulo}</h1>
            <p className="text-base text-chocolate-suave md:text-[15px]">{detalle}</p>
          </div>
          {children}
        </div>
      </div>
    </main>
  )
}
