import type { Tables } from '../../types/database'

export type EstadoBono = 'vendido' | 'redimido' | 'vencido'
export type Bono = {
  id: string; created_at: string; codigo: string; tipo: 'valor' | 'servicio'; valor: number; servicio: string | null
  compra: string; para: string; mensaje: string; color: string; vence: string; origen: 'venta' | 'referido'; estado: EstadoBono
}
export type Plantilla = Tables<'plantillas_bono'>
export type DatosBono = {
  tipo: 'valor' | 'servicio'
  valor: number | null
  servicio: string | null
  compra: string
  para: string
  meses: number
  mensaje: string
  color: string
  metodo: string
}
export type ResumenBonos = { vendidos: number; valor: number; redimidos: number; vencidos: number }
