import { datosDe } from '../../../lib/respuesta'
import { instante, sumarDias } from '../../../lib/fechas'
import { supabase } from '../../../lib/supabase'
import type { AtencionDatos, Bloqueo, Cita, DetalleCita, HoraLibre, NuevaCitaDatos } from '../types'

const CAMPOS = `id, inicio, fin, estado, origen, descuento_pct, servicio:servicios(id, nombre, duracion_min), estilista:estilistas(id, nombre),
  clienta:clientas_resumen(id, nombre, celular, etiqueta), mensajes(id, tipo, estado)` as const
const DETALLE = `id, inicio, fin, estado, origen, descuento_pct, servicio:servicios(id, nombre, duracion_min), estilista:estilistas(id, nombre),
  clienta:clientas_resumen(id, nombre, celular, etiqueta, cafe, musica, hobbies, alergias, ultima_nota, nivel, puntos),
  mensajes(id, tipo, estado, texto, ruta), venta:ventas(total, metodo_pago, nota, venta_items(descripcion))` as const

/** Citas entre dos días (ambos incluidos), sin las canceladas. */
export const listarCitas = async (desde: string, hasta: string): Promise<Cita[]> =>
  datosDe(await supabase.from('citas').select(CAMPOS).gte('inicio', instante(desde)).lt('inicio', instante(sumarDias(hasta, 1)))
    .neq('estado', 'cancelada').order('inicio').overrideTypes<Cita[], { merge: false }>())

export const cargarCita = async (id: string): Promise<DetalleCita> =>
  datosDe(await supabase.from('citas').select(DETALLE).eq('id', id).single().overrideTypes<DetalleCita, { merge: false }>())

export const horasDisponibles = async (servicio: string, fecha: string, estilista: string): Promise<HoraLibre[]> =>
  datosDe(await supabase.rpc('horas_disponibles', { p_servicio: servicio, p_fecha: fecha, p_estilista: estilista }))

export const agendar = async (d: NuevaCitaDatos) =>
  datosDe(await supabase.rpc('agendar_cita', { p_clienta: d.clienta, p_servicio: d.servicio, p_estilista: d.estilista, p_inicio: d.inicio }))

export async function cambiarEstado(cita: string, estado: 'en_atencion' | 'no_asistio' | 'cancelada'): Promise<void> {
  datosDe(await supabase.rpc('cambiar_estado_cita', { p_cita: cita, p_estado: estado }))
}

export const registrarAtencion = async (d: AtencionDatos) =>
  datosDe(await supabase.rpc('registrar_atencion', {
    p_cita: d.cita, p_servicios: d.servicios, p_estilista: d.estilista, p_metodo: d.metodo, p_nota: d.nota,
    p_codigo_bono: d.codigoBono || undefined,
  })) as unknown as { total: number; puntos: number }

export const listarBloqueos = async (desde: string, hasta: string): Promise<Bloqueo[]> =>
  datosDe(await supabase.from('bloqueos').select('id, estilista_id, tipo, inicio, fin, estilista:estilistas(nombre)')
    .gt('fin', instante(desde)).lt('inicio', instante(sumarDias(hasta, 1))).order('inicio')
    .overrideTypes<Bloqueo[], { merge: false }>())

export async function crearBloqueo(b: { estilista: string; tipo: string; inicio: string; fin: string }): Promise<void> {
  datosDe(await supabase.from('bloqueos').insert({ estilista_id: b.estilista, tipo: b.tipo, inicio: b.inicio, fin: b.fin }).select('id').single())
}
export async function borrarBloqueo(id: string): Promise<void> {
  datosDe(await supabase.from('bloqueos').delete().eq('id', id).select('id').single())
}

export async function marcarMensaje(id: string, estado: 'enviado' | 'fallido'): Promise<void> {
  datosDe(await supabase.rpc('marcar_mensaje', { p_mensaje: id, p_estado: estado }))
}

export async function resumenRecordatorios(hoy: string) {
  const contar = () => supabase.from('mensajes').select('id', { count: 'exact', head: true }).eq('tipo', 'recordatorio')
  const manana = sumarDias(hoy, 1)
  const [enviados, porEnviar, manana_, fallidos] = await Promise.all([
    contar().in('estado', ['enviado', 'leido']).gte('enviado_en', instante(hoy)),
    contar().eq('estado', 'programado').lt('programado_para', instante(manana)),
    contar().eq('estado', 'programado').gte('programado_para', instante(manana)).lt('programado_para', instante(sumarDias(manana, 1))),
    contar().eq('estado', 'fallido').gte('programado_para', instante(sumarDias(hoy, -7))),
  ])
  for (const r of [enviados, porEnviar, manana_, fallidos]) if (r.error) throw r.error
  return { enviados: enviados.count ?? 0, porEnviar: porEnviar.count ?? 0, manana: manana_.count ?? 0, fallidos: fallidos.count ?? 0 }
}

/** Cuántas citas de este mes llegaron por el enlace público. */
export async function citasPorEnlace(desdeMes: string) {
  const base = () => supabase.from('citas').select('id', { count: 'exact', head: true }).gte('created_at', instante(desdeMes))
  const [todas, enlace] = await Promise.all([base(), base().eq('origen', 'link')])
  if (todas.error ?? enlace.error) throw (todas.error ?? enlace.error)
  return { todas: todas.count ?? 0, enlace: enlace.count ?? 0 }
}
