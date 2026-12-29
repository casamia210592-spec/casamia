import type { ReactNode } from 'react'
import { Avatar } from './Avatar'

/** Avatar + nombre + detalle. Si recibe alAbrir, el nombre abre la ficha. */
export function Persona({ nombre, detalle, alAbrir, chico, tono }: {
  nombre: string
  detalle?: ReactNode
  alAbrir?: () => void
  chico?: boolean
  tono?: 'claro' | 'blanco' | 'fuerte'
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar nombre={nombre} tamano={chico ? 'chico' : 'medio'} tono={tono} />
      <div className="flex min-w-0 flex-col items-start gap-0.5">
        {alAbrir ? (
          <button type="button" onClick={alAbrir} className="-my-3 py-3 text-left text-[14.5px] font-medium hover:text-salvia-oscuro hover:underline">
            {nombre}
          </button>
        ) : (
          <span className="text-[14.5px] font-medium">{nombre}</span>
        )}
        {detalle && <span className="text-[13px] text-chocolate-suave">{detalle}</span>}
      </div>
    </div>
  )
}
