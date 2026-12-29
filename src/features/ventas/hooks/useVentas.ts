import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { dinero } from '../../../lib/formato'
import * as servicio from '../services/ventas.service'
import type { FiltroVentas } from '../types'

export const useProductosVenta = () => useConsulta(servicio.listarProductosVenta)
export const usePaquetes = () => useConsulta(servicio.listarPaquetes)
export const useVentas = (f: FiltroVentas, limite: number) => useConsulta(() => servicio.listarVentas(f, limite), [f, limite])
const exito = (r: { total: number; puntos: number }) => `Venta cobrada · ${dinero(r.total)}${r.puntos ? ` · +${r.puntos} puntos` : ''}`
export const useCobrar = (alTerminar: () => void) => useAccion(servicio.cobrarProductos, { exito, alTerminar })
export const useVenderPaquete = (alTerminar: () => void) => useAccion(servicio.venderPaquete, { exito, alTerminar })
export const useGuardarPaquete = (alTerminar: () => void) => useAccion(servicio.guardarPaquete, { exito: 'Paquete guardado', alTerminar })
