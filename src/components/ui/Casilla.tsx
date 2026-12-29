import type { ReactNode } from 'react'

export function Casilla({ marcada, alCambiar, children, disabled, className = '' }: {
  marcada: boolean
  alCambiar: (v: boolean) => void
  children: ReactNode
  disabled?: boolean
  className?: string
}) {
  return (
    <label className={`flex min-h-11 items-center gap-3 text-sm leading-normal ${disabled ? 'opacity-50' : ''} ${className}`}>
      <input type="checkbox" checked={marcada} disabled={disabled} onChange={(e) => alCambiar(e.target.checked)}
        className="size-[22px] shrink-0 accent-salvia" />
      <span>{children}</span>
    </label>
  )
}
