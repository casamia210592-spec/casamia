import type { Tables } from '../../types/database'
import type { Tono } from '../../components/ui/Etiqueta'

export type Canje = Tables<'canjes'>
export type DatosCanje = Pick<Canje, 'nombre' | 'puntos' | 'servicio_id' | 'activo'>
export type TipoMovimiento = 'ganados' | 'canjeados' | 'vencidos'
export type MovimientoPuntos = { id: string; created_at: string; tipo: TipoMovimiento; puntos: number; detalle: string; clienta: { nombre: string } }

export const TIPOS: Record<TipoMovimiento, { texto: string; tono: Tono }> = {
  ganados: { texto: 'Ganados', tono: 'exito' },
  canjeados: { texto: 'Canjeados', tono: 'salvia' },
  vencidos: { texto: 'Vencidos', tono: 'peligro' },
}
