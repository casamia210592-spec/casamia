import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useSesion } from '../hooks/useSesion'

/** Muestra el módulo solo si la usuaria tiene el permiso; si no, la lleva al primero que sí tenga. */
export function RutaModulo({ modulo, children }: { modulo: string; children: ReactNode }) {
  const { puede, modulos } = useSesion()
  if (puede(modulo)) return children
  const primero = modulos[0]
  if (primero) return <Navigate to={primero.ruta} replace />
  return <p className="p-10 text-center text-sm text-chocolate-suave">Tu usuario no tiene módulos asignados. Habla con la administradora.</p>
}
