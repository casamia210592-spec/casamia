import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { hoy, inicioDeMes } from '../../../lib/fechas'
import { plural } from '../../../lib/formato'
import * as servicio from '../services/estilistas.service'
import type { Quincena } from '../types'

export const useDesempenoMes = () => useConsulta(() => servicio.cargarDesempeno(inicioDeMes(hoy()), hoy()))
export const useLiquidacion = (q: Quincena) => useConsulta(() => servicio.cargarLiquidacion(q.desde, q.hasta), [q.desde, q.hasta])
export const usePendientes = (id: string) => useConsulta(() => servicio.contarPendientes(id), [id])
export const useGuardarEstilista = (alTerminar: () => void) => useAccion(servicio.guardarEstilista, { exito: 'Estilista guardada', alTerminar })
export const useEliminarEstilista = (alTerminar: () => void) => useAccion(servicio.eliminarEstilista, {
  exito: (n) => (n ? `Estilista eliminada · ${plural(n, 'cita reasignada', 'citas reasignadas')}` : 'Estilista eliminada'), alTerminar,
})
