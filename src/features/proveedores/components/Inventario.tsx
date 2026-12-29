import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Estado } from '../../../components/ui/Estado'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Tabla } from '../../../components/ui/Tabla'
import { numero } from '../../../lib/formato'
import { useProductos } from '../hooks/useProveedores'
import { estadoStock } from '../reglas'
import type { Producto } from '../types'
import { AjustarStock } from './AjustarStock'
import { FormularioProducto } from './FormularioProducto'

const estado = (p: Producto) => <Etiqueta tono={estadoStock(p).tono}>{estadoStock(p).texto}</Etiqueta>

export function Inventario() {
  const consulta = useProductos()
  const [editar, setEditar] = useState<Producto | 'nuevo' | null>(null)
  const [ajustar, setAjustar] = useState<Producto | null>(null)
  const acciones = (p: Producto) => (
    <div className="flex justify-end gap-2">
      <Boton chico variante="secundario" aria-label={`Ajustar ${p.nombre}`} onClick={() => setAjustar(p)}>Ajustar</Boton>
      <Boton chico variante="suave" aria-label={`Editar ${p.nombre}`} onClick={() => setEditar(p)}>Editar</Boton>
    </div>
  )
  return (
    <>
      <Boton variante="secundario" icono="mas" className="self-start" onClick={() => setEditar('nuevo')}>Nuevo producto o insumo</Boton>
      <Estado consulta={consulta}>
        {(productos) => (
          <Tabla filas={productos} clave={(p) => p.id} vacio="Aún no hay productos ni insumos."
            columnas={[
              { titulo: 'Insumo', fuerte: true, celda: (p) => p.nombre },
              { titulo: 'Stock', celda: (p) => `${numero(p.stock)} ${p.unidad}` },
              { titulo: 'Mínimo', celda: (p) => `${numero(p.stock_minimo)} ${p.unidad}` },
              { titulo: 'Proveedor', celda: (p) => p.proveedor?.nombre ?? '—' },
              { titulo: 'Estado', celda: estado },
              { titulo: 'Acciones', derecha: true, celda: acciones },
            ]}
            tarjeta={(p) => (
              <>
                <div className="flex items-center justify-between gap-2"><span className="font-medium">{p.nombre}</span>{estado(p)}</div>
                <Dato nombre="Stock / mínimo">{numero(p.stock)} / {numero(p.stock_minimo)} {p.unidad}</Dato>
                {acciones(p)}
              </>
            )} />
        )}
      </Estado>
      {editar && <FormularioProducto inicial={editar === 'nuevo' ? undefined : editar} alCerrar={() => setEditar(null)} />}
      {ajustar && <AjustarStock producto={ajustar} alCerrar={() => setAjustar(null)} />}
    </>
  )
}
