import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { hoy, inicioDeMes } from '../../../lib/fechas'
import * as servicio from '../services/bonos.service'

export const useBonos = (limite: number) => useConsulta(() => servicio.listarBonos(limite), [limite])
export const useResumenBonos = () => useConsulta(() => servicio.resumirBonos(inicioDeMes(hoy())))
export const usePlantillas = () => useConsulta(servicio.listarPlantillas)
export const useReferidosAnio = () => useConsulta(() => servicio.resumirReferidos(`${hoy().slice(0, 4)}-01-01`))
export const useVenderBono = (alTerminar: (codigo: string) => void) =>
  useAccion(servicio.venderBono, { exito: (c) => `Bono ${c} vendido`, alTerminar })
export const useRedimirBono = (alTerminar: () => void) =>
  useAccion(servicio.redimirBono, { exito: (para) => `Bono redimido para ${para}`, alTerminar })
