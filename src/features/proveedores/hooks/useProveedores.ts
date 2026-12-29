import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { numero } from '../../../lib/formato'
import * as servicio from '../services/proveedores.service'

export const useProveedores = () => useConsulta(servicio.listarProveedores)
export const useCompras = (limite: number) => useConsulta(() => servicio.listarCompras(limite), [limite])
export const useProductos = () => useConsulta(servicio.listarProductos)
export const useGuardarProveedor = (alTerminar: () => void) => useAccion(servicio.guardarProveedor, { exito: 'Proveedor guardado', alTerminar })
export const useGuardarCompra = (alTerminar: () => void) => useAccion(servicio.guardarCompra, { exito: 'Compra registrada', alTerminar })
export const usePagarCompra = (alTerminar: () => void) => useAccion(servicio.pagarCompra, { exito: 'Factura pagada', alTerminar })
export const useGuardarProducto = (alTerminar: () => void) => useAccion(servicio.guardarProducto, { exito: 'Producto guardado', alTerminar })
export const useAjustarStock = (alTerminar: () => void) =>
  useAccion(servicio.ajustarStock, { exito: (n) => `Inventario actualizado · quedan ${numero(n)}`, alTerminar })
