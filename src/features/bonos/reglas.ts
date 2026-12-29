import type { Tono } from '../../components/ui/Etiqueta'
import { fechaCorta } from '../../lib/fechas'
import { dinero } from '../../lib/formato'
import type { DatosTarjeta } from './imagenBono'
import type { Bono, EstadoBono } from './types'

export const ESTADOS_BONO: Record<EstadoBono, { texto: string; tono: Tono }> = {
  vendido: { texto: 'Vendido', tono: 'salvia' },
  redimido: { texto: 'Redimido', tono: 'exito' },
  vencido: { texto: 'Vencido', tono: 'peligro' },
}
/** Blanco sobre los tonos oscuros de la marca y chocolate sobre los claros (rosa nude, lino). */
export function textoSobre(fondo: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(fondo.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b > 165 ? '#66442e' : '#ffffff'
}

export const VALORES_SUGERIDOS = [50_000, 80_000, 100_000, 150_000]
export const VENCIMIENTOS = [3, 6, 12]

export const describirBono = (b: Pick<Bono, 'servicio' | 'valor'>) => b.servicio ?? `Valor ${dinero(b.valor)}`

export const tarjetaDe = (b: Bono, negocio: string): DatosTarjeta => ({
  titulo: b.servicio?.toLowerCase() ?? dinero(b.valor), mensaje: b.mensaje, para: b.para, de: b.compra,
  codigo: b.codigo, vence: fechaCorta(b.vence), color: b.color, negocio,
})
