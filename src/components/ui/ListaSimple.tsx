import type { ReactNode } from 'react'

/** Filas "texto · valor o acción" dentro de una tarjeta. */
export function ListaSimple<T>({ filas, clave, izquierda, derecha, vacio }: {
  filas: T[]
  clave: (f: T) => string
  izquierda: (f: T) => ReactNode
  derecha?: (f: T) => ReactNode
  vacio: string
}) {
  if (!filas.length) return <p className="text-sm text-chocolate-suave">{vacio}</p>
  return (
    <ul className="flex flex-col gap-3">
      {filas.map((f) => (
        <li key={clave(f)} className="flex items-center justify-between gap-3 text-sm">
          <div className="min-w-0">{izquierda(f)}</div>
          {derecha && <div className="flex shrink-0 items-center gap-2">{derecha(f)}</div>}
        </li>
      ))}
    </ul>
  )
}
