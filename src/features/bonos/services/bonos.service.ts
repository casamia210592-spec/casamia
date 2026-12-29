import { instante } from '../../../lib/fechas'
import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { Bono, DatosBono, Plantilla, ResumenBonos } from '../types'

export const listarBonos = async (limite: number): Promise<{ bonos: Bono[]; total: number }> => {
  const r = await supabase.from('bonos_detalle').select('*', { count: 'exact' }).order('created_at', { ascending: false }).limit(limite)
    .overrideTypes<Bono[], { merge: false }>()
  return { bonos: datosDe(r), total: r.count ?? 0 }
}

/** Vendidos y redimidos del mes; vencidos sin usar en total. */
export async function resumirBonos(mes: string): Promise<ResumenBonos> {
  const contar = () => supabase.from('bonos_detalle').select('id', { count: 'exact', head: true })
  const [ventas, redimidos, vencidos] = await Promise.all([
    supabase.from('bonos').select('valor').eq('origen', 'venta').gte('created_at', instante(mes)),
    contar().gte('redimido_en', instante(mes)),
    contar().eq('estado', 'vencido'),
  ])
  const v = datosDe(ventas)
  if (redimidos.error ?? vencidos.error) throw (redimidos.error ?? vencidos.error)
  return { vendidos: v.length, valor: v.reduce((a, b) => a + b.valor, 0), redimidos: redimidos.count ?? 0, vencidos: vencidos.count ?? 0 }
}

export const listarPlantillas = async (): Promise<Plantilla[]> => datosDe(await supabase.from('plantillas_bono').select('*').order('orden'))

/** Devuelve el código único del bono. */
export const venderBono = async (d: DatosBono): Promise<string> =>
  datosDe(await supabase.rpc('vender_bono', {
    p_tipo: d.tipo, p_valor: d.valor ?? undefined, p_servicio: d.servicio ?? undefined, p_compra: d.compra, p_para: d.para,
    p_meses: d.meses, p_mensaje: d.mensaje, p_color: d.color, p_metodo: d.metodo,
  }))

/** Devuelve para quién era. */
export const redimirBono = async (codigo: string): Promise<string> => datosDe(await supabase.rpc('redimir_bono', { p_codigo: codigo }))

export async function resumirReferidos(inicioAnio: string) {
  const r = datosDe(await supabase.from('clientas_resumen').select('visitas').not('referida_por', 'is', null).gte('created_at', instante(inicioAnio)))
  return { traidas: r.length, volvieron: r.filter((c) => (c.visitas ?? 0) > 1).length }
}
