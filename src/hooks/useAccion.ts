import { useState } from 'react'
import { textoError } from '../lib/respuesta'
import { useAviso } from './avisos'
import { useRefresco } from './refresco'

type Opciones<R> = { exito?: string | ((r: R) => string); alTerminar?: (r: R) => void }

/** Ejecuta un cambio: evita dobles clics, avisa el resultado y refresca lo que está en pantalla. */
export function useAccion<A extends unknown[], R>(accion: (...a: A) => Promise<R>, opciones: Opciones<R> = {}) {
  const [ocupado, setOcupado] = useState(false)
  const avisar = useAviso()
  const { refrescar } = useRefresco()

  const ejecutar = async (...a: A) => {
    if (ocupado) return
    setOcupado(true)
    try {
      const r = await accion(...a)
      const { exito, alTerminar } = opciones
      if (exito) avisar(typeof exito === 'function' ? exito(r) : exito)
      refrescar()
      alTerminar?.(r)
    } catch (e) {
      avisar(textoError(e))
    } finally {
      setOcupado(false)
    }
  }
  return { ejecutar, ocupado }
}
