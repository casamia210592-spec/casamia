import type { MetodoPago } from '../catalogos/types'
import type { MovimientoCaja, TipoMovimiento } from './types'

/** Totales de una caja. Bonos y puntos no son dinero nuevo, así que no suman a los ingresos. */
export function totalesCaja(base: number, movimientos: MovimientoCaja[], metodos: MetodoPago[]) {
  const sumar = (tipo: TipoMovimiento, filtro: (m: MetodoPago) => boolean = () => true) => {
    const codigos = new Set(metodos.filter(filtro).map((m) => m.codigo))
    return movimientos.filter((m) => m.tipo === tipo && codigos.has(m.metodo_pago)).reduce((a, m) => a + m.valor, 0)
  }
  const ingresos = sumar('ingreso', (m) => m.cuenta_ingreso)
  const ingresosEfectivo = sumar('ingreso', (m) => m.es_efectivo)
  const egresosEfectivo = sumar('egreso', (m) => m.es_efectivo)
  return {
    ingresos, ingresosEfectivo, egresosEfectivo,
    egresos: sumar('egreso'),
    esperado: base + ingresosEfectivo - egresosEfectivo,
    digital: ingresos - ingresosEfectivo,
    porMetodo: metodos.map((m) => ({ codigo: m.codigo, nombre: m.nombre, total: sumar('ingreso', (x) => x.codigo === m.codigo) })),
  }
}
export type Totales = ReturnType<typeof totalesCaja>

export function cuadre(contado: number | null, esperado: number) {
  if (contado === null) return { diferencia: null, texto: 'Escribe el efectivo contado para ver la diferencia.', tono: 'normal' as const }
  const d = contado - esperado
  if (d === 0) return { diferencia: d, texto: 'La caja cuadra.', tono: 'salvia' as const }
  return d > 0
    ? { diferencia: d, texto: 'Sobra dinero en caja.', tono: 'alerta' as const }
    : { diferencia: d, texto: 'Falta dinero en caja. Revisa los movimientos.', tono: 'peligro' as const }
}
