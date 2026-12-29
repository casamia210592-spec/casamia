import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { TablesUpdate } from '../../../types/database'
import type { Catalogos } from '../types'

export async function cargarCatalogos(): Promise<Catalogos> {
  const [negocio, metodos, categorias, niveles, origenes, tipos, servicios, estilistas] = await Promise.all([
    supabase.from('negocio').select('*').single().then(datosDe),
    supabase.from('metodos_pago').select('*').eq('activo', true).order('orden').then(datosDe),
    supabase.from('categorias').select('*').order('orden').then(datosDe),
    supabase.from('niveles').select('*').order('minimo_anual').then(datosDe),
    supabase.from('origenes').select('nombre').eq('activo', true).order('orden').then(datosDe),
    supabase.from('tipos_bloqueo').select('nombre').order('orden').then(datosDe),
    supabase.from('servicios').select('*').eq('activo', true).order('precio').then(datosDe),
    supabase.from('estilistas').select('*, estilista_servicios(servicio_id)').eq('activa', true).order('created_at').then(datosDe),
  ])
  const orden = new Map(categorias.map((c) => [c.codigo, c.orden]))
  return {
    negocio, metodos, categorias, niveles,
    origenes: origenes.map((o) => o.nombre),
    tiposBloqueo: tipos.map((t) => t.nombre),
    servicios: servicios.sort((a, b) => (orden.get(a.categoria) ?? 0) - (orden.get(b.categoria) ?? 0)),
    estilistas: estilistas.map(({ estilista_servicios, ...e }) => ({
      ...e, servicioIds: estilista_servicios.map((s) => s.servicio_id),
    })),
  }
}

export async function guardarNegocio(id: string, cambios: TablesUpdate<'negocio'>): Promise<void> {
  datosDe(await supabase.from('negocio').update(cambios).eq('id', id).select('id').single())
}
