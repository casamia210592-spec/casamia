import { useState } from 'react'
import { BotonIcono } from '../../../components/ui/BotonIcono'
import { Estado } from '../../../components/ui/Estado'
import { Icono } from '../../../components/ui/Icono'
import { Rejilla } from '../../../components/ui/Rejilla'
import { dinero, numero } from '../../../lib/formato'
import { useProductosVenta } from '../hooks/useVentas'
import type { Carrito } from '../types'
import { VentaActual } from './VentaActual'

export function VentaRapida() {
  const consulta = useProductosVenta()
  const [carrito, setCarrito] = useState<Carrito>({})
  const cambiar = (id: string, n: number) => setCarrito((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + n) }))
  return (
    <Estado consulta={consulta}>
      {(productos) => productos.length ? (
        <Rejilla tipo="lateral">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {productos.map((p) => {
              const quedan = p.stock - (carrito[p.id] ?? 0)
              return (
                <li key={p.id} className="flex min-w-0 flex-col gap-2.5 rounded-2xl bg-white p-3.5 shadow-tarjeta md:p-4">
                  <span className="flex h-20 items-center justify-center rounded-xl bg-lino text-chocolate-suave"><Icono nombre="frasco" className="size-7" /></span>
                  <span className="text-sm font-medium">{p.nombre}</span>
                  <div className="mt-auto flex items-center justify-between gap-1">
                    <span className="text-[13px] text-chocolate-suave">{dinero(p.precio)}<br />{quedan > 0 ? `${numero(quedan)} ${p.unidad}` : 'Agotado'}</span>
                    <BotonIcono icono="mas" etiqueta={`Agregar ${p.nombre}`} className="bg-salvia-claro text-salvia-oscuro" disabled={quedan < 1} onClick={() => cambiar(p.id, 1)} />
                  </div>
                </li>
              )
            })}
          </ul>
          <VentaActual productos={productos} carrito={carrito} alQuitar={(id) => cambiar(id, -1)} alVaciar={() => setCarrito({})} />
        </Rejilla>
      ) : (
        <p className="rounded-2xl bg-white p-8 text-center text-sm text-chocolate-suave shadow-tarjeta">
          No hay productos para vender. Créalos en Proveedores e inventario y marca “Se vende a clientas”.
        </p>
      )}
    </Estado>
  )
}
