import { useEffect, useRef, useState } from 'react'
import { textoError } from '../lib/respuesta'
import { useRefresco } from './refresco'

export type Consulta<T> = { datos: T | undefined; error: string; cargando: boolean }

/** Pide datos al montar, cuando cambian las claves y después de cada cambio guardado. */
export function useConsulta<T>(consultar: () => Promise<T>, claves: unknown[] = []): Consulta<T> {
  const { version } = useRefresco()
  const clave = JSON.stringify(claves)
  const [estado, setEstado] = useState<Consulta<T> & { clave: string }>({
    datos: undefined, error: '', cargando: true, clave,
  })
  const funcion = useRef(consultar)
  useEffect(() => {
    funcion.current = consultar
  })

  useEffect(() => {
    let vigente = true
    funcion.current().then(
      (datos) => vigente && setEstado({ datos, error: '', cargando: false, clave }),
      (e) => vigente && setEstado((s) => ({ ...s, error: textoError(e), cargando: false, clave })),
    )
    return () => {
      vigente = false
    }
  }, [clave, version])

  return { datos: estado.datos, error: estado.error, cargando: estado.cargando || estado.clave !== clave }
}
