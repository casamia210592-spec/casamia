import type { Tables } from '../../types/database'

export type Automatizacion = Tables<'automatizaciones'> & { enviados: number; resultado: number }
export type MensajePendiente = {
  id: string; tipo: string; texto: string; ruta: string | null; programado_para: string
  clienta: { nombre: string; celular: string }
}
export type Respuesta = { id: string; calificacion: number; comentario: string | null; respondida_en: string; clienta: { nombre: string } }
