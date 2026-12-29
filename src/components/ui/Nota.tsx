import type { ReactNode } from 'react'

const TONOS = {
  normal: 'bg-lino',
  salvia: 'bg-salvia-claro',
  alerta: 'bg-alerta-claro/70',
  peligro: 'bg-peligro-claro/80',
  exito: 'bg-exito-claro',
}

export function Nota({ tono = 'normal', className = '', children }: {
  tono?: keyof typeof TONOS
  className?: string
  children: ReactNode
}) {
  return <div className={`flex min-w-0 flex-col gap-2.5 rounded-[14px] p-4 text-sm ${TONOS[tono]} ${className}`}>{children}</div>
}
