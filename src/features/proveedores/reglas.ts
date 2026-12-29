import type { Tono } from '../../components/ui/Etiqueta'
import { fechaCorta, hoy } from '../../lib/fechas'
import type { Compra, Producto } from './types'

export function estadoCompra(c: Compra): { texto: string; tono: Tono } {
  if (c.pagada_en) return { texto: 'Pagada', tono: 'exito' }
  if (!c.vence) return { texto: 'Por pagar', tono: 'alerta' }
  return c.vence < hoy() ? { texto: `Venció ${fechaCorta(c.vence)}`, tono: 'peligro' } : { texto: `Vence ${fechaCorta(c.vence)}`, tono: 'alerta' }
}

export const porAcabarse = (p: Producto) => p.stock <= p.stock_minimo
export function estadoStock(p: Producto): { texto: string; tono: Tono } {
  if (p.stock <= 0) return { texto: 'Agotado', tono: 'peligro' }
  return porAcabarse(p) ? { texto: 'Pedir pronto', tono: 'alerta' } : { texto: 'Bien', tono: 'exito' }
}

/** Acepta "1,5" y "1.5"; cantidades de insumos como litros o gramos. */
export function aCantidad(t: string): number | null {
  const n = Number(t.trim().replace(',', '.'))
  return t.trim() && Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null
}
