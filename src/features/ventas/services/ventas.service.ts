import { hoy, inicioDeMes, instante, lunesDe } from '../../../lib/fechas'
import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { DatosPaquete, FiltroVentas, Paquete, ProductoVenta, Venta } from '../types'

type Cobro = { total: number; puntos: number }

export const listarProductosVenta = async (): Promise<ProductoVenta[]> =>
  datosDe(await supabase.from('productos').select('id, nombre, precio, stock, unidad').eq('activo', true).eq('para_venta', true).order('nombre')
    .overrideTypes<ProductoVenta[], { merge: false }>())

export const cobrarProductos = async (v: { items: { producto_id: string; cantidad: number }[]; metodo: string; clienta: string | null }) =>
  datosDe(await supabase.rpc('vender_productos', { p_items: v.items, p_metodo: v.metodo, p_clienta: v.clienta ?? undefined })) as unknown as Cobro

export async function listarPaquetes(): Promise<Paquete[]> {
  const [paquetes, activos] = await Promise.all([
    supabase.from('paquetes').select('*').eq('activo', true).order('precio').then(datosDe),
    supabase.rpc('paquetes_activos').then(datosDe),
  ])
  return paquetes.map((p) => {
    const a = activos.find((x) => x.paquete_id === p.id)
    return { ...p, activos: a?.activos ?? 0, vendidosMes: a?.vendidos_mes ?? 0 }
  })
}

export async function guardarPaquete(d: DatosPaquete, id?: string): Promise<void> {
  datosDe(id
    ? await supabase.from('paquetes').update(d).eq('id', id).select('id').single()
    : await supabase.from('paquetes').insert(d).select('id').single())
}

export const venderPaquete = async (paquete: string, clienta: string, metodo: string) =>
  datosDe(await supabase.rpc('vender_paquete', { p_paquete: paquete, p_clienta: clienta, p_metodo: metodo })) as unknown as Cobro

const DESDE = { hoy: () => hoy(), semana: () => lunesDe(hoy()), mes: () => inicioDeMes(hoy()) }

/** categoria 'producto' filtra las ventas de mostrador. */
export async function listarVentas(f: FiltroVentas, limite: number): Promise<{ ventas: Venta[]; total: number }> {
  const porCategoria = f.categoria && f.categoria !== 'producto'
  let consulta = supabase.from('ventas').select(
    `id, created_at, total, metodo_pago, clienta:clientas(nombre), estilista:estilistas(nombre), venta_items${porCategoria ? '!inner' : ''}(descripcion, cantidad, categoria)`,
    { count: 'exact' }).gte('created_at', instante(DESDE[f.rango]()))
  if (f.estilista) consulta = consulta.eq('estilista_id', f.estilista)
  if (porCategoria) consulta = consulta.eq('venta_items.categoria', f.categoria)
  if (f.categoria === 'producto') consulta = consulta.eq('tipo', 'productos')
  const r = await consulta.order('created_at', { ascending: false }).limit(limite).overrideTypes<Venta[], { merge: false }>()
  return { ventas: datosDe(r), total: r.count ?? 0 }
}
