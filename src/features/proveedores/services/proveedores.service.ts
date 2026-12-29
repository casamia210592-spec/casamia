import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { Compra, DatosCompra, DatosProducto, DatosProveedor, Producto, Proveedor } from '../types'

export const listarProveedores = async (): Promise<Proveedor[]> =>
  datosDe(await supabase.from('proveedores').select('*').eq('activo', true).order('nombre'))

export async function guardarProveedor(d: DatosProveedor, id?: string): Promise<void> {
  datosDe(id
    ? await supabase.from('proveedores').update(d).eq('id', id).select('id').single()
    : await supabase.from('proveedores').insert(d).select('id').single())
}

/** Primero lo que falta por pagar. */
export async function listarCompras(limite: number): Promise<{ compras: Compra[]; total: number }> {
  const r = await supabase.from('compras').select('*, proveedor:proveedores(nombre)', { count: 'exact' })
    .order('pagada_en', { ascending: false, nullsFirst: true }).order('vence', { nullsFirst: false }).limit(limite)
  return { compras: datosDe(r), total: r.count ?? 0 }
}

export async function guardarCompra(d: DatosCompra): Promise<void> {
  datosDe(await supabase.from('compras').insert(d).select('id').single())
}

export async function pagarCompra(id: string, metodo: string): Promise<void> {
  datosDe(await supabase.rpc('pagar_compra', { p_compra: id, p_metodo: metodo }))
}

export const listarProductos = async (): Promise<Producto[]> =>
  datosDe(await supabase.from('productos').select('*, proveedor:proveedores(nombre)').eq('activo', true).order('nombre'))

export async function guardarProducto(d: DatosProducto, inicial: { id: string } | { stock: number }): Promise<void> {
  datosDe('id' in inicial
    ? await supabase.from('productos').update(d).eq('id', inicial.id).select('id').single()
    : await supabase.from('productos').insert({ ...d, stock: inicial.stock }).select('id').single())
}

export const ajustarStock = async (producto: string, cantidad: number, motivo: string): Promise<number> =>
  datosDe(await supabase.rpc('ajustar_stock', { p_producto: producto, p_cantidad: cantidad, p_motivo: motivo }))
