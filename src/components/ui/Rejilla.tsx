import type { ReactNode } from 'react'

const COLUMNAS = {
  indicadores: 'grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5',
  dos: 'grid-cols-1 gap-3 md:grid-cols-2 md:gap-5',
  tres: 'grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-3',
  cuatro: 'grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-3 2xl:grid-cols-4',
  lateral: 'grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]',
}

export function Rejilla({ tipo, children }: { tipo: keyof typeof COLUMNAS; children: ReactNode }) {
  return <div className={`grid *:min-w-0 ${COLUMNAS[tipo]}`}>{children}</div>
}
