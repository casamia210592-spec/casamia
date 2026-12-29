import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { BonosMes, Periodo, Retorno, ServicioVendido, Tramo } from '../types'

export const cargarIngresos = async (periodo: Periodo): Promise<Tramo[]> => datosDe(await supabase.rpc('reporte_ingresos', { p_periodo: periodo }))

export const cargarServicios = async (desde: string, hasta: string): Promise<ServicioVendido[]> =>
  datosDe(await supabase.rpc('reporte_servicios', { p_desde: desde, p_hasta: hasta }))

export const cargarBonos = async (): Promise<BonosMes[]> => datosDe(await supabase.rpc('reporte_bonos'))

export async function cargarRetorno(hoy: string, corteAnterior: string): Promise<Retorno> {
  const tasa = async (corte: string) => datosDe({ ...(await supabase.rpc('tasa_retorno', { p_corte: corte })) }) as number | null
  const [actual, anterior] = await Promise.all([tasa(hoy), tasa(corteAnterior)])
  return { actual, anterior }
}
