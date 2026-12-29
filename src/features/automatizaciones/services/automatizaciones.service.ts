import { instante } from '../../../lib/fechas'
import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { TablesUpdate } from '../../../types/database'
import type { Automatizacion, MensajePendiente, Respuesta } from '../types'

export async function listarAutomatizaciones(): Promise<Automatizacion[]> {
  const [lista, resumen] = await Promise.all([
    supabase.from('automatizaciones').select('*').order('orden').then(datosDe),
    supabase.rpc('automatizaciones_resumen').then(datosDe),
  ])
  return lista.map((a) => {
    const r = resumen.find((x) => x.codigo === a.codigo)
    return { ...a, enviados: r?.enviados ?? 0, resultado: r?.resultado ?? 0 }
  })
}

export async function guardarAutomatizacion(id: string, cambios: Pick<TablesUpdate<'automatizaciones'>, 'activa' | 'valor' | 'mensaje'>): Promise<void> {
  datosDe(await supabase.from('automatizaciones').update(cambios).eq('id', id).select('id').single())
}

export async function listarPendientes(): Promise<{ mensajes: MensajePendiente[]; total: number }> {
  const r = await supabase.from('mensajes').select('id, tipo, texto, ruta, programado_para, clienta:clientas(nombre, celular)', { count: 'exact' })
    .eq('estado', 'programado').lte('programado_para', new Date().toISOString()).order('programado_para').limit(20)
    .overrideTypes<MensajePendiente[], { merge: false }>()
  return { mensajes: datosDe(r), total: r.count ?? 0 }
}

/** Crea los mensajes de cumpleaños, retoque y reactivación que tocan hoy. */
export const prepararMensajes = async (): Promise<number> => datosDe(await supabase.rpc('preparar_mensajes'))

export const listarRespuestas = async (desde: string): Promise<Respuesta[]> =>
  datosDe(await supabase.from('encuestas').select('id, calificacion, comentario, respondida_en, clienta:clientas(nombre)')
    .gte('respondida_en', instante(desde)).order('respondida_en', { ascending: false }).overrideTypes<Respuesta[], { merge: false }>())
