import { useConsulta } from '../../../hooks/useConsulta'
import { hoy, inicioDeMes, sumarDias } from '../../../lib/fechas'
import * as servicio from '../services/reportes.service'
import type { Periodo } from '../types'

export const useIngresos = (p: Periodo) => useConsulta(() => servicio.cargarIngresos(p), [p])
export const useServiciosMes = () => useConsulta(() => servicio.cargarServicios(inicioDeMes(hoy()), hoy()))
export const useBonosMes = () => useConsulta(servicio.cargarBonos)
/** Compara con el corte al cierre del mes pasado. */
export const useRetorno = () => useConsulta(() => servicio.cargarRetorno(hoy(), sumarDias(inicioDeMes(hoy()), -1)))
