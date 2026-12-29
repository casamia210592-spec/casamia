import type { Tables } from '../../types/database'

export type ProductoVenta = { id: string; nombre: string; precio: number; stock: number; unidad: string }
export type Paquete = Tables<'paquetes'> & { activos: number; vendidosMes: number }
export type DatosPaquete = Pick<Tables<'paquetes'>, 'nombre' | 'tipo' | 'descripcion' | 'precio' | 'valor_normal' | 'vigencia_dias' | 'activo'>
export type Venta = {
  id: string; created_at: string; total: number; metodo_pago: string
  clienta: { nombre: string } | null
  estilista: { nombre: string } | null
  venta_items: { descripcion: string; cantidad: number; categoria: string | null }[]
}
export type Rango = 'hoy' | 'semana' | 'mes'
export type FiltroVentas = { rango: Rango; estilista: string; categoria: string }
export type Carrito = Record<string, number>
