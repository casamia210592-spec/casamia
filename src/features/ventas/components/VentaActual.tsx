import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { BotonIcono } from '../../../components/ui/BotonIcono'
import { Dato } from '../../../components/ui/Dato'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { dinero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { metodosDinero } from '../../catalogos/reglas'
import { BuscarClienta } from '../../clientas/components/BuscarClienta'
import { useCobrar } from '../hooks/useVentas'
import type { Carrito, ProductoVenta } from '../types'

export function VentaActual({ productos, carrito, alQuitar, alVaciar }: {
  productos: ProductoVenta[]
  carrito: Carrito
  alQuitar: (id: string) => void
  alVaciar: () => void
}) {
  const metodos = metodosDinero(useCatalogos().metodos)
  const [metodo, setMetodo] = useState(metodos[0]?.codigo ?? null)
  const [clienta, setClienta] = useState<string | null>(null)
  const [conClienta, setConClienta] = useState(false)
  const { ejecutar, ocupado } = useCobrar(() => { alVaciar(); setClienta(null); setConClienta(false) })
  const items = productos.filter((p) => carrito[p.id]).map((p) => ({ ...p, cantidad: carrito[p.id] }))
  const total = items.reduce((a, p) => a + p.precio * p.cantidad, 0)

  return (
    <Tarjeta titulo="Venta actual">
      <ListaSimple filas={items} clave={(p) => p.id} vacio="Agrega productos con +."
        izquierda={(p) => `${p.cantidad} × ${p.nombre}`}
        derecha={(p) => <><span className="font-medium">{dinero(p.precio * p.cantidad)}</span><BotonIcono icono="menos" etiqueta={`Quitar ${p.nombre}`} onClick={() => alQuitar(p.id)} /></>} />
      <Dato nombre="Total" total>{dinero(total)}</Dato>
      {conClienta
        ? <BuscarClienta valor={clienta} alElegir={setClienta} />
        : <Boton variante="suave" chico icono="nueva" className="self-start" onClick={() => setConClienta(true)}>Sumar puntos a una clienta</Boton>}
      <Pastillas etiqueta="Método de pago" valor={metodo} alElegir={setMetodo} opciones={metodos.map((m) => ({ valor: m.codigo, texto: m.nombre }))} />
      <Boton disabled={!items.length || !metodo || ocupado}
        onClick={() => ejecutar({ items: items.map((p) => ({ producto_id: p.id, cantidad: p.cantidad })), metodo: metodo!, clienta })}>
        {ocupado ? 'Cobrando…' : `Cobrar ${dinero(total)}`}
      </Boton>
    </Tarjeta>
  )
}
