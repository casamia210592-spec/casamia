import type { ReactNode } from 'react'

export function Dato({ nombre, children, fuerte, total }: { nombre: ReactNode; children: ReactNode; fuerte?: boolean; total?: boolean }) {
  return (
    <div className={`flex justify-between gap-3 ${total ? 'border-t border-borde pt-2.5 text-base' : 'text-sm'}`}>
      <span className={total ? 'text-chocolate' : 'text-chocolate-suave'}>{nombre}</span>
      <span className={`text-right ${fuerte || total ? 'font-medium' : ''}`}>{children}</span>
    </div>
  )
}
