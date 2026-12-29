export type DatosEstilista = {
  nombre: string
  celular: string
  dias: number[]
  entra: number
  sale: number
  comision: number
  servicios: string[]
}
export type Desempeno = { estilista_id: string; servicios: number; ingresos: number; repiten_pct: number }
export type FilaLiquidacion = { estilista_id: string; nombre: string; servicios: number; ingresos: number; a_pagar: number }
export type Quincena = { desde: string; hasta: string; texto: string }
