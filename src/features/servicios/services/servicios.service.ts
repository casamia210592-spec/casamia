import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { DatosServicio, Servicio } from '../types'

/** Incluye los desactivados, para poder reactivarlos. */
export const listarServicios = async (): Promise<Servicio[]> =>
  datosDe(await supabase.from('servicios').select('*').order('activo', { ascending: false }).order('nombre'))

export async function guardarServicio(d: DatosServicio, id?: string): Promise<void> {
  datosDe(id
    ? await supabase.from('servicios').update(d).eq('id', id).select('id').single()
    : await supabase.from('servicios').insert(d).select('id').single())
}
