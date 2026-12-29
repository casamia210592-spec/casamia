import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import * as servicio from '../services/caja.service'

export const useCaja = () => useConsulta(servicio.cargarCaja)
export const useCierres = () => useConsulta(servicio.listarCierres)
export const useAbrirCaja = (alTerminar: () => void) => useAccion(servicio.abrirCaja, { exito: 'Caja abierta', alTerminar })
export const useCerrarCaja = (alTerminar: () => void) =>
  useAccion(servicio.cerrarCaja, { exito: (c) => (c.diferencia === 0 ? 'Caja cerrada · todo cuadra' : 'Caja cerrada · la diferencia quedó guardada'), alTerminar })
export const useRegistrarMovimiento = (alTerminar: () => void) => useAccion(servicio.registrarMovimiento, { exito: 'Movimiento registrado', alTerminar })
