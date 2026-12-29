import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { numero } from '../../../lib/formato'
import * as servicio from '../services/puntos.service'

export const useCanjes = () => useConsulta(servicio.listarCanjes)
export const useMovimientosPuntos = () => useConsulta(servicio.listarMovimientos)
export const useGuardarCanje = (alTerminar: () => void) => useAccion(servicio.guardarCanje, { exito: 'Catálogo actualizado', alTerminar })
export const useCanjear = () => useAccion(servicio.canjear, { exito: (saldo) => `Canje registrado · le quedan ${numero(saldo)} puntos` })
export const useCambiarRegla = () => useAccion(servicio.cambiarRegla, { exito: 'Regla actualizada' })
