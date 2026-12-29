import type { ReactNode } from 'react'
import type { Consulta } from '../../hooks/useConsulta'
import { useRefresco } from '../../hooks/refresco'
import { Boton } from './Boton'
import { Cargando } from './Cargando'

/** Muestra carga y error de una consulta; con datos, pinta el contenido. */
export function Estado<T>({ consulta, children }: { consulta: Consulta<T>; children: (datos: T) => ReactNode }) {
  const { refrescar } = useRefresco()
  if (consulta.datos !== undefined) return <>{children(consulta.datos)}</>
  if (consulta.error) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 rounded-2xl bg-white p-8 text-center text-sm shadow-tarjeta">
        <p>{consulta.error}</p>
        <Boton variante="secundario" chico onClick={refrescar}>Reintentar</Boton>
      </div>
    )
  }
  return <Cargando />
}
