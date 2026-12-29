import type { ReactNode } from 'react'

export function Tarjeta({ titulo, accion, className = '', children }: {
  titulo?: string
  accion?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section className={`flex min-w-0 flex-col gap-4 rounded-2xl bg-white p-[18px] shadow-tarjeta md:p-6 ${className}`}>
      {titulo && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-titulo text-[17px] tracking-wide">{titulo}</h2>
          {accion}
        </div>
      )}
      {children}
    </section>
  )
}
