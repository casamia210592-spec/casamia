import type { Tables } from '../../types/database'

export type Proveedor = Tables<'proveedores'>
export type DatosProveedor = Omit<Proveedor, 'id' | 'created_at'>
export type Compra = Tables<'compras'> & { proveedor: { nombre: string } }
export type DatosCompra = Pick<Compra, 'proveedor_id' | 'factura' | 'fecha' | 'valor' | 'vence'>
export type Producto = Tables<'productos'> & { proveedor: { nombre: string } | null }
/** El stock solo se escribe al crear; después cambia con ajustes y ventas. */
export type DatosProducto = Pick<Producto, 'nombre' | 'unidad' | 'para_venta' | 'precio' | 'stock_minimo' | 'proveedor_id' | 'activo'>
