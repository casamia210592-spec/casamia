import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { Canje, DatosCanje, MovimientoPuntos } from '../types'

export const listarCanjes = async (): Promise<Canje[]> =>
  datosDe(await supabase.from('canjes').select('*').eq('activo', true).order('puntos'))

export async function guardarCanje(d: DatosCanje, id?: string): Promise<void> {
  datosDe(id
    ? await supabase.from('canjes').update(d).eq('id', id).select('id').single()
    : await supabase.from('canjes').insert(d).select('id').single())
}

export const listarMovimientos = async (): Promise<MovimientoPuntos[]> =>
  datosDe(await supabase.from('movimientos_puntos').select('id, created_at, tipo, puntos, detalle, clienta:clientas(nombre)')
    .order('created_at', { ascending: false }).limit(30).overrideTypes<MovimientoPuntos[], { merge: false }>())

/** Devuelve el saldo que le queda. */
export const canjear = async (clienta: string, canje: string): Promise<number> =>
  datosDe(await supabase.rpc('canjear_puntos', { p_clienta: clienta, p_canje: canje }))

export async function cambiarRegla(puntos: number): Promise<void> {
  datosDe(await supabase.rpc('cambiar_regla_puntos', { p_puntos: puntos }))
}
