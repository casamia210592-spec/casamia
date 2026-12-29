import { DIAS, horaDeMinutos, SEMANA } from '../../lib/fechas'
import { listaTexto, mayuscula } from '../../lib/formato'
import type { Catalogos, Categoria, Estilista, MetodoPago, Servicio } from './types'

/** Métodos que son dinero de verdad (sin bono ni puntos). */
export const metodosDinero = (m: MetodoPago[]) => m.filter((x) => x.cuenta_ingreso)

/** "Manos y pies": en qué es fuerte una estilista según sus servicios. */
export function especialidad(e: Estilista, servicios: Servicio[], categorias: Categoria[]): string {
  const suyas = new Set(servicios.filter((s) => e.servicioIds.includes(s.id)).map((s) => s.categoria))
  const nombres = categorias.filter((c) => c.es_especialidad && suyas.has(c.codigo)).map((c) => c.nombre.toLowerCase())
  return nombres.length ? mayuscula(listaTexto(nombres)) : 'Sin especialidad'
}

/** "Lun a sáb" o "mar, jue, sáb". */
export function textoDias(dias: number[]): string {
  const pos = SEMANA.map((d, i) => (dias.includes(d) ? i : -1)).filter((i) => i >= 0)
  if (!pos.length) return 'Sin días'
  const nombre = (i: number) => DIAS[SEMANA[i]]
  const seguidos = pos.length > 2 && pos[pos.length - 1] - pos[0] === pos.length - 1
  return mayuscula(seguidos ? `${nombre(pos[0])} a ${nombre(pos[pos.length - 1])}` : pos.map(nombre).join(', '))
}
export const textoHorario = (dias: number[], desde: number, hasta: number) =>
  `${textoDias(dias)} · ${horaDeMinutos(desde)} – ${horaDeMinutos(hasta)}`

/** Puntos que suma un servicio antes del multiplicador del nivel. */
export const puntosDeServicio = (s: Pick<Servicio, 'puntos' | 'precio'>, porMil: number) => s.puntos ?? (s.precio / 1000) * porMil

export const nombreServicio = (c: Catalogos, id: string | null) => c.servicios.find((s) => s.id === id)?.nombre ?? null
export const nombreEstilista = (c: Catalogos, id: string | null) => c.estilistas.find((e) => e.id === id)?.nombre ?? null
