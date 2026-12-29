import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { DatosEstilista, Desempeno, FilaLiquidacion } from '../types'

export const cargarDesempeno = async (desde: string, hasta: string): Promise<Desempeno[]> =>
  datosDe(await supabase.rpc('desempeno_estilistas', { p_desde: desde, p_hasta: hasta }))

export const cargarLiquidacion = async (desde: string, hasta: string): Promise<FilaLiquidacion[]> =>
  datosDe(await supabase.rpc('liquidacion', { p_desde: desde, p_hasta: hasta }))

export const guardarEstilista = async (d: DatosEstilista, id?: string): Promise<string> =>
  datosDe(await supabase.rpc('guardar_estilista', {
    p_nombre: d.nombre, p_celular: d.celular, p_dias: d.dias, p_entra: d.entra, p_sale: d.sale,
    p_comision: d.comision, p_servicios: d.servicios, p_id: id,
  }))

/** Cuántas citas pendientes tiene; se deben pasar a otra antes de eliminarla. */
export async function contarPendientes(id: string): Promise<number> {
  const { count, error } = await supabase.from('citas').select('id', { count: 'exact', head: true })
    .eq('estilista_id', id).in('estado', ['confirmada', 'en_atencion'])
  if (error) throw error
  return count ?? 0
}

/** Devuelve cuántas citas se pasaron. */
export async function eliminarEstilista(id: string, reasignar: string | null): Promise<number> {
  return datosDe(await supabase.rpc('eliminar_estilista', { p_id: id, p_reasignar: reasignar ?? undefined }))
}
