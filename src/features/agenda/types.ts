import type { Tono } from '../../components/ui/Etiqueta'
import type { EtiquetaClienta } from '../clientas/types'

export type EstadoCita = 'confirmada' | 'en_atencion' | 'atendida' | 'no_asistio' | 'cancelada'
export type EstadoMensaje = 'programado' | 'enviado' | 'leido' | 'fallido'

export type Cita = {
  id: string
  inicio: string
  fin: string
  estado: EstadoCita
  origen: 'interna' | 'link'
  descuento_pct: number
  servicio: { id: string; nombre: string; duracion_min: number }
  estilista: { id: string; nombre: string }
  clienta: { id: string; nombre: string; celular: string; etiqueta: EtiquetaClienta }
  mensajes: { id: string; tipo: string; estado: EstadoMensaje }[]
}
export type DetalleCita = Omit<Cita, 'clienta' | 'mensajes'> & {
  clienta: Cita['clienta'] & {
    cafe: string | null; musica: string | null; hobbies: string | null; alergias: string | null
    ultima_nota: string | null; nivel: string | null; puntos: number
  }
  mensajes: (Cita['mensajes'][number] & { texto: string; ruta: string | null })[]
  venta: { total: number; metodo_pago: string; nota: string | null; venta_items: { descripcion: string }[] } | null
}
export type Bloqueo = { id: string; estilista_id: string; tipo: string; inicio: string; fin: string; estilista: { nombre: string } }
export type HoraLibre = { estilista_id: string; inicio: string }

export type NuevaCitaDatos = { clienta: string; servicio: string; estilista: string; inicio: string }
export type AtencionDatos = { cita: string; servicios: string[]; estilista: string; metodo: string; nota: string; codigoBono: string }

export const ESTADOS: Record<EstadoCita, { texto: string; tono: Tono; fondo: string }> = {
  confirmada: { texto: 'Confirmada', tono: 'salvia', fondo: 'bg-salvia-claro' },
  en_atencion: { texto: 'En atención', tono: 'alerta', fondo: 'bg-alerta-claro' },
  atendida: { texto: 'Atendida', tono: 'exito', fondo: 'bg-exito-claro' },
  no_asistio: { texto: 'No asistió', tono: 'peligro', fondo: 'bg-peligro-claro opacity-75' },
  cancelada: { texto: 'Cancelada', tono: 'peligro', fondo: 'bg-linea opacity-75' },
}
export const RECORDATORIO: Record<EstadoMensaje, { texto: string; color: string }> = {
  leido: { texto: 'Leído', color: 'text-exito' },
  enviado: { texto: 'Enviado', color: 'text-salvia-oscuro' },
  programado: { texto: 'Por enviar', color: 'text-chocolate-suave' },
  fallido: { texto: 'No se envió', color: 'text-peligro' },
}
