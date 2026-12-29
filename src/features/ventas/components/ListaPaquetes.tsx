import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Rejilla } from '../../../components/ui/Rejilla'
import { dinero } from '../../../lib/formato'
import { usePaquetes } from '../hooks/useVentas'
import type { Paquete } from '../types'
import { FormularioPaquete } from './FormularioPaquete'
import { VenderPaquete } from './VenderPaquete'

export function ListaPaquetes() {
  const consulta = usePaquetes()
  const [editar, setEditar] = useState<Paquete | 'nuevo' | null>(null)
  const [vender, setVender] = useState<Paquete | null>(null)
  return (
    <>
      <Boton variante="secundario" icono="mas" className="self-start" onClick={() => setEditar('nuevo')}>Nuevo paquete o membresía</Boton>
      <Estado consulta={consulta}>
        {(paquetes) => paquetes.length ? (
          <Rejilla tipo="dos">
            {paquetes.map((p) => {
              const ahorro = (p.valor_normal ?? 0) - p.precio
              return (
                <section key={p.id} className="flex flex-col gap-3 rounded-2xl bg-white p-[18px] shadow-tarjeta md:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-titulo text-[17px] tracking-wide">{p.nombre}</h2>
                    <Etiqueta>{p.tipo === 'membresia' ? 'Membresía' : 'Paquete'}</Etiqueta>
                  </div>
                  <p className="text-sm text-chocolate-suave">{p.descripcion}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-titulo text-[28px] font-light">{dinero(p.precio)}</span>
                    {ahorro > 0 && <span className="text-[13px] text-chocolate-suave">Ahorra {dinero(ahorro)}</span>}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    <span className="flex-1 text-[13px] text-chocolate-suave">{p.activos} activos · {p.vendidosMes} vendidos este mes</span>
                    <Boton chico variante="suave" onClick={() => setEditar(p)}>Editar</Boton>
                    <Boton chico onClick={() => setVender(p)}>Vender</Boton>
                  </div>
                </section>
              )
            })}
          </Rejilla>
        ) : <p className="rounded-2xl bg-white p-8 text-center text-sm text-chocolate-suave shadow-tarjeta">Aún no hay paquetes ni membresías.</p>}
      </Estado>
      {editar && <FormularioPaquete inicial={editar === 'nuevo' ? undefined : editar} alCerrar={() => setEditar(null)} />}
      {vender && <VenderPaquete paquete={vender} alCerrar={() => setVender(null)} />}
    </>
  )
}
