import type { Tables } from '../../types/database'

export type Caja = Tables<'cajas'>
export type TipoMovimiento = 'ingreso' | 'egreso'
export type MovimientoCaja = { id: string; created_at: string; tipo: TipoMovimiento; concepto: string; metodo_pago: string; valor: number }
export type EstadoCaja = { caja: Caja | null; movimientos: MovimientoCaja[]; ultima: Caja | null }
export type Cierre = { esperado: number; contado: number; diferencia: number }
