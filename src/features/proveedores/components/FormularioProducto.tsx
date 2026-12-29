import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Casilla } from '../../../components/ui/Casilla'
import { Panel } from '../../../components/ui/Panel'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Selector } from '../../../components/ui/Selector'
import { aNumero } from '../../../lib/formato'
import { useGuardarProducto, useProveedores } from '../hooks/useProveedores'
import { aCantidad } from '../reglas'
import type { Producto } from '../types'

export function FormularioProducto({ inicial, alCerrar }: { inicial?: Producto; alCerrar: () => void }) {
  const { datos: proveedores = [] } = useProveedores()
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [unidad, setUnidad] = useState(inicial?.unidad ?? 'unidades')
  const [stock, setStock] = useState('0')
  const [minimo, setMinimo] = useState(String(inicial?.stock_minimo ?? 0))
  const [venta, setVenta] = useState(inicial?.para_venta ?? false)
  const [precio, setPrecio] = useState(String(inicial?.precio ?? ''))
  const [proveedor, setProveedor] = useState(inicial?.proveedor_id ?? '')
  const { ejecutar, ocupado } = useGuardarProducto(alCerrar)
  const listo = nombre.trim() && unidad.trim() && aCantidad(stock) !== null && aCantidad(minimo) !== null && (!venta || aNumero(precio) !== null)
  const guardar = (activo: boolean) => ejecutar({
    nombre: nombre.trim(), unidad: unidad.trim(), stock_minimo: aCantidad(minimo)!, para_venta: venta,
    precio: venta ? aNumero(precio) : (inicial?.precio ?? null), proveedor_id: proveedor || null, activo,
  }, inicial ? { id: inicial.id } : { stock: aCantidad(stock)! })

  return (
    <Panel titulo={inicial ? 'Editar producto' : 'Nuevo producto o insumo'} alCerrar={alCerrar} pie={
      <>
        {inicial && <Boton variante="peligroSuave" className="md:mr-auto" disabled={!listo || ocupado} onClick={() => guardar(false)}>Quitar del inventario</Boton>}
        <Boton disabled={!listo || ocupado} onClick={() => guardar(true)}>Guardar</Boton>
      </>}>
      <Campo etiqueta="Nombre" value={nombre} alCambiar={setNombre} maxLength={80} />
      <Rejilla tipo="dos">
        <Campo etiqueta="Unidad" placeholder="unidades, ml, cajas…" value={unidad} alCambiar={setUnidad} maxLength={20} />
        <Campo etiqueta="Mínimo antes de pedir" inputMode="decimal" value={minimo} alCambiar={setMinimo} />
        {!inicial && <Campo etiqueta="Cantidad actual" inputMode="decimal" value={stock} alCambiar={setStock} />}
      </Rejilla>
      <Selector etiqueta="Proveedor" vacio="Sin proveedor" valor={proveedor} alCambiar={setProveedor} opciones={proveedores.map((p) => ({ valor: p.id, texto: p.nombre }))} />
      <Casilla marcada={venta} alCambiar={setVenta}>Se vende a clientas</Casilla>
      {venta && <Campo etiqueta="Precio de venta (COP)" inputMode="numeric" value={precio} alCambiar={setPrecio} />}
    </Panel>
  )
}
