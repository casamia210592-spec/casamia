import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Estado } from '../../../components/ui/Estado'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { celular } from '../../../lib/formato'
import { useProveedores } from '../hooks/useProveedores'
import type { Proveedor } from '../types'
import { FormularioProveedor } from './FormularioProveedor'

export function ListaProveedores() {
  const consulta = useProveedores()
  const [editar, setEditar] = useState<Proveedor | 'nuevo' | null>(null)
  return (
    <>
      <Boton variante="secundario" icono="mas" className="self-start" onClick={() => setEditar('nuevo')}>Nuevo proveedor</Boton>
      <Estado consulta={consulta}>
        {(lista) => lista.length ? (
          <Rejilla tipo="dos">
            {lista.map((p) => (
              <Tarjeta key={p.id} titulo={p.nombre} accion={<Boton chico variante="suave" aria-label={`Editar ${p.nombre}`} onClick={() => setEditar(p)}>Editar</Boton>}>
                <Dato nombre="NIT">{p.nit || '—'}</Dato>
                <Dato nombre="Contacto">{[p.contacto, p.celular && celular(p.celular)].filter(Boolean).join(' · ') || '—'}</Dato>
                <Dato nombre="Productos">{p.productos || '—'}</Dato>
              </Tarjeta>
            ))}
          </Rejilla>
        ) : <p className="rounded-2xl bg-white p-8 text-center text-sm text-chocolate-suave shadow-tarjeta">Aún no hay proveedores.</p>}
      </Estado>
      {editar && <FormularioProveedor inicial={editar === 'nuevo' ? undefined : editar} alCerrar={() => setEditar(null)} />}
    </>
  )
}
