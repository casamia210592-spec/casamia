import { datosDe } from '../../../lib/respuesta'
import { soloDigitos } from '../../../lib/formato'
import { supabase } from '../../../lib/supabase'
import type { MensajeWhatsApp } from '../../../lib/whatsapp'
import type { BonoClienta, Clienta, Conteos, DatosClienta, FiltroClientas, VisitaClienta } from '../types'

/** Quita lo que PostgREST usa como sintaxis dentro de or(). */
const limpiar = (q: string) => q.replace(/[%,()"\\*]/g, ' ').trim()

export async function listarClientas(filtro: FiltroClientas, busqueda: string, limite: number): Promise<{ clientas: Clienta[]; total: number }> {
  let consulta = supabase.from('clientas_resumen').select('*', { count: 'exact' })
  if (filtro === 'cumple') consulta = consulta.lt('cumple_en_dias', 7)
  else if (filtro !== 'todas') consulta = consulta.eq('etiqueta', filtro)
  const q = limpiar(busqueda)
  const digitos = soloDigitos(q)
  if (q) consulta = consulta.or(`nombre.ilike.*${q}*${digitos ? `,celular.like.*${digitos}*` : ''}`)
  const r = await consulta.order('total', { ascending: false }).order('nombre').limit(limite).overrideTypes<Clienta[], { merge: false }>()
  return { clientas: datosDe(r), total: r.count ?? 0 }
}

export const contarClientas = async () => datosDe(await supabase.rpc('clientas_conteos')) as unknown as Conteos

export const cargarClienta = async (id: string): Promise<Clienta> =>
  datosDe(await supabase.from('clientas_resumen').select('*').eq('id', id).single().overrideTypes<Clienta, { merge: false }>())

export const listarCumpleanos = async (): Promise<Clienta[]> =>
  datosDe(await supabase.from('clientas_resumen').select('*').lt('cumple_en_dias', 7).order('cumple_en_dias')
    .overrideTypes<Clienta[], { merge: false }>())

export const listarPorRecuperar = async (): Promise<Clienta[]> =>
  datosDe(await supabase.from('clientas_resumen').select('*').in('etiqueta', ['riesgo', 'perdida']).order('dias_sin_venir').limit(20)
    .overrideTypes<Clienta[], { merge: false }>())

export const listarReferidoras = async (): Promise<Clienta[]> =>
  datosDe(await supabase.from('clientas_resumen').select('*').gt('referidas', 0).order('referidas', { ascending: false }).limit(5)
    .overrideTypes<Clienta[], { merge: false }>())

export const listarVisitas = async (id: string): Promise<VisitaClienta[]> =>
  datosDe(await supabase.from('ventas').select('id, created_at, total, nota, estilista:estilistas(nombre), venta_items(descripcion)')
    .eq('clienta_id', id).order('created_at', { ascending: false }).limit(30))

export const listarBonosActivos = async (id: string): Promise<BonoClienta[]> =>
  datosDe(await supabase.from('bonos_detalle').select('id, codigo, valor, servicio, vence').eq('clienta_id', id).eq('estado', 'vendido')
    .order('vence').overrideTypes<BonoClienta[], { merge: false }>())

export async function guardarClienta(d: DatosClienta, id?: string): Promise<string> {
  const r = id
    ? await supabase.from('clientas').update(d).eq('id', id).select('id').single()
    : await supabase.from('clientas').insert(d).select('id').single()
  return datosDe(r).id
}

/** Registra el mensaje como enviado y devuelve el texto listo para abrir WhatsApp. */
export const prepararMensaje = async (clienta: string, tipo: 'cumple' | 'retoque' | 'reactivacion') =>
  datosDe(await supabase.rpc('enviar_mensaje', { p_clienta: clienta, p_tipo: tipo })) as unknown as MensajeWhatsApp

/** De una lista de clientas, a cuáles ya se les escribió hace poco. */
export async function yaEscritas(ids: string[], tipo: string, desde: string): Promise<string[]> {
  if (!ids.length) return []
  const r = datosDe(await supabase.from('mensajes').select('clienta_id').in('clienta_id', ids).eq('tipo', tipo).gte('enviado_en', desde))
  return r.map((m) => m.clienta_id)
}
