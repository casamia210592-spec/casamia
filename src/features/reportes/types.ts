export type Periodo = 'dia' | 'semana' | 'mes'
export type Tramo = { etiqueta: string; total: number }
export type ServicioVendido = { servicio: string; cantidad: number }
export type BonosMes = { etiqueta: string; vendidos: number; redimidos: number }
/** null: aún no hay visitas suficientes para calcularla. */
export type Retorno = { actual: number | null; anterior: number | null }
