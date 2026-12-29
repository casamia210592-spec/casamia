import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { Cierre, EstadoCaja, MovimientoCaja, TipoMovimiento } from '../types'

/** La caja abierta con sus movimientos; si está cerrada, el último cierre. */
export async function cargarCaja(): Promise<EstadoCaja> {
  const ultima = (await supabase.from('cajas').select('*').order('created_at', { ascending: false }).limit(1).then(datosDe))[0] ?? null
  const caja = ultima && !ultima.cerrada_en ? ultima : null
  const movimientos = ultima
    ? datosDe(await supabase.from('caja_movimientos').select('id, created_at, tipo, concepto, metodo_pago, valor').eq('caja_id', ultima.id)
      .order('created_at', { ascending: false }).overrideTypes<MovimientoCaja[], { merge: false }>())
    : []
  return { caja, movimientos, ultima }
}

export const listarCierres = async () =>
  datosDe(await supabase.from('cajas').select('*').not('cerrada_en', 'is', null).order('cerrada_en', { ascending: false }).limit(7))

export const abrirCaja = async (base: number) => datosDe(await supabase.rpc('abrir_caja', { p_base: base }))

export const cerrarCaja = async (contado: number) => datosDe(await supabase.rpc('cerrar_caja', { p_contado: contado })) as unknown as Cierre

export async function registrarMovimiento(m: { tipo: TipoMovimiento; concepto: string; metodo: string; valor: number }): Promise<void> {
  datosDe(await supabase.rpc('registrar_movimiento', { p_tipo: m.tipo, p_concepto: m.concepto, p_metodo: m.metodo, p_valor: m.valor }))
}
