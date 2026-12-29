import type { ReactNode } from 'react'

const TONOS = {
  oliva: 'bg-oliva-claro text-oliva-oscuro',
  fuerte: 'bg-oliva text-white',
  exito: 'bg-exito-claro text-exito',
  alerta: 'bg-alerta-claro text-alerta',
  peligro: 'bg-peligro-claro text-peligro',
  info: 'bg-info-claro text-info',
}
export type Tono = keyof typeof TONOS

export function Etiqueta({ tono = 'oliva', punto, children }: { tono?: Tono; punto?: boolean; children: ReactNode }) {
  return (
    <span className={`inline-flex min-h-7 w-fit items-center gap-1.5 rounded-full px-3 py-0.5 text-[12.5px] font-medium ${TONOS[tono]}`}>
      {punto && <span className="size-2 shrink-0 rounded-full bg-current" />}
      {children}
    </span>
  )
}
