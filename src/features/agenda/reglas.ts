import type { Cita, DetalleCita } from './types'

/** Alto en px de una hora en la agenda del día. */
export const PX_HORA = 72

export const recordatorioDe = <T extends { tipo: string }>(c: { mensajes: T[] }) => c.mensajes.find((m) => m.tipo === 'recordatorio')

export const sePuedeRegistrar = (c: Pick<Cita, 'estado'>) => c.estado === 'confirmada' || c.estado === 'en_atencion'

export const resumenAtencion = (v: NonNullable<DetalleCita['venta']>) => v.venta_items.map((i) => i.descripcion).join(' + ')

/** Posición de un bloque dentro de la jornada visible, recortado a sus límites. */
export function ubicar(desde: number, hasta: number, abre: number, cierra: number) {
  const a = Math.max(desde, abre)
  const b = Math.min(hasta, cierra)
  if (b <= a) return null
  return { top: ((a - abre) / 60) * PX_HORA + 2, height: Math.max(((b - a) / 60) * PX_HORA - 4, 28) }
}
