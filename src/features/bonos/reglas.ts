import type { Tono } from '../../components/ui/Etiqueta'
import { fechaCorta } from '../../lib/fechas'
import { dinero } from '../../lib/formato'
import type { DatosTarjeta } from './imagenBono'
import type { Bono, EstadoBono } from './types'

export const ESTADOS_BONO: Record<EstadoBono, { texto: string; tono: Tono }> = {
  vendido: { texto: 'Vendido', tono: 'oliva' },
  redimido: { texto: 'Redimido', tono: 'exito' },
  vencido: { texto: 'Vencido', tono: 'peligro' },
}
export const VALORES_SUGERIDOS = [50_000, 80_000, 100_000, 150_000]
export const VENCIMIENTOS = [3, 6, 12]

export const describirBono = (b: Pick<Bono, 'servicio' | 'valor'>) => b.servicio ?? `Valor ${dinero(b.valor)}`

export const tarjetaDe = (b: Bono, negocio: string): DatosTarjeta => ({
  titulo: b.servicio?.toLowerCase() ?? dinero(b.valor), mensaje: b.mensaje, para: b.para, de: b.compra,
  codigo: b.codigo, vence: fechaCorta(b.vence), color: b.color, negocio,
})
