import { useState } from 'react'
import { Encabezado } from '../components/ui/Encabezado'
import { Pestanas } from '../components/ui/Pestanas'
import { Inventario } from '../features/proveedores/components/Inventario'
import { ListaCompras } from '../features/proveedores/components/ListaCompras'
import { ListaProveedores } from '../features/proveedores/components/ListaProveedores'
import { useProductos } from '../features/proveedores/hooks/useProveedores'
import { porAcabarse } from '../features/proveedores/reglas'
import { plural } from '../lib/formato'

export default function Proveedores() {
  const [pestana, setPestana] = useState<'proveedores' | 'compras' | 'inventario'>('proveedores')
  const { datos: productos = [] } = useProductos()
  const bajos = productos.filter(porAcabarse).length
  return (
    <>
      <Encabezado titulo="Proveedores e inventario" detalle={bajos ? `${plural(bajos, 'insumo está', 'insumos están')} por acabarse` : 'Inventario al día'} />
      <Pestanas valor={pestana} alElegir={setPestana} opciones={[
        { valor: 'proveedores', texto: 'Proveedores' }, { valor: 'compras', texto: 'Compras y cuentas por pagar' }, { valor: 'inventario', texto: 'Inventario' },
      ]} />
      {pestana === 'proveedores' && <ListaProveedores />}
      {pestana === 'compras' && <ListaCompras />}
      {pestana === 'inventario' && <Inventario />}
    </>
  )
}
