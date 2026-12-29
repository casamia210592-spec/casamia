import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { DatosReserva, EncuestaPublica, EstilistaPublica, NegocioPublico, ReservaHecha, ServicioPublico } from '../types'

/** Funciones que se pueden usar sin iniciar sesión. */
export const cargarNegocio = async () =>
  datosDe(await supabase.rpc('publico_negocio')) as unknown as NegocioPublico

export const listarServicios = async (): Promise<ServicioPublico[]> => datosDe(await supabase.rpc('publico_servicios'))

export const listarEstilistas = async (servicio: string): Promise<EstilistaPublica[]> =>
  datosDe(await supabase.rpc('publico_estilistas', { p_servicio: servicio }))

export async function listarHoras(servicio: string, fecha: string, estilista: string | null): Promise<string[]> {
  const horas = datosDe(await supabase.rpc('publico_horas', {
    p_servicio: servicio, p_fecha: fecha, p_estilista: estilista ?? undefined,
  }))
  return horas.map((h) => h.inicio)
}

export const codigoValido = async (codigo: string) =>
  datosDe(await supabase.rpc('publico_codigo_valido', { p_codigo: codigo }))

export const reservar = async (d: DatosReserva) =>
  datosDe(await supabase.rpc('publico_agendar', {
    p_servicio: d.servicio, p_estilista: d.estilista ?? undefined, p_inicio: d.inicio,
    p_nombre: d.nombre, p_celular: d.celular, p_codigo: d.codigo || undefined, p_acepta: d.acepta,
  })) as unknown as ReservaHecha

export const cargarEncuesta = async (token: string) =>
  datosDe(await supabase.rpc('publico_encuesta', { p_token: token })) as unknown as EncuestaPublica | null

/** Devuelve el enlace para dejar reseña, si corresponde. */
export async function responderEncuesta(token: string, calificacion: number, comentario: string): Promise<string | null> {
  const { data, error } = await supabase.rpc('publico_responder_encuesta', {
    p_token: token, p_calificacion: calificacion, p_comentario: comentario,
  })
  return datosDe({ data: { url: data as string | null }, error }).url
}
