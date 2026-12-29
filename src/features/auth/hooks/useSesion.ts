import { createContext, useContext } from 'react'
import type { Sesion } from '../types'

export type EstadoSesion = { sesion: Sesion | null; cargando: boolean; error: string; reintentar: () => void }

export const SesionContext = createContext<EstadoSesion>({ sesion: null, cargando: true, error: '', reintentar: () => {} })

export const useEstadoSesion = () => useContext(SesionContext)

/** Para pantallas internas, donde siempre hay sesión. */
export function useSesion() {
  const { sesion } = useContext(SesionContext)
  if (!sesion) throw new Error('useSesion solo se usa dentro de una ruta protegida')
  return {
    ...sesion,
    esEstilista: sesion.rol === 'estilista',
    esAdmin: sesion.rol === 'admin',
    puede: (modulo: string) => sesion.modulos.some((m) => m.codigo === modulo),
  }
}
