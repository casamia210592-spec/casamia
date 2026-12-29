import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Buscador } from '../../../components/ui/Buscador'
import { Nota } from '../../../components/ui/Nota'
import { Persona } from '../../../components/ui/Persona'
import { useRetraso } from '../../../hooks/useRetraso'
import { celular, plural } from '../../../lib/formato'
import { useClienta, useListaClientas } from '../hooks/useClientas'

/** Busca y elige una clienta dentro de un formulario. */
export function BuscarClienta({ valor, alElegir, alCrear }: {
  valor: string | null
  alElegir: (id: string | null) => void
  alCrear?: () => void
}) {
  return valor ? <Elegida id={valor} alCambiar={() => alElegir(null)} /> : <Busqueda alElegir={alElegir} alCrear={alCrear} />
}

function Elegida({ id, alCambiar }: { id: string; alCambiar: () => void }) {
  const { datos: c } = useClienta(id)
  return (
    <Nota tono="salvia" className="flex-row! items-center justify-between">
      {c ? <Persona nombre={c.nombre} detalle={`${celular(c.celular)} · ${plural(c.visitas, 'visita', 'visitas')}`} chico tono="blanco" /> : <span>Cargando…</span>}
      <Boton variante="suave" chico onClick={alCambiar}>Cambiar</Boton>
    </Nota>
  )
}

function Busqueda({ alElegir, alCrear }: { alElegir: (id: string) => void; alCrear?: () => void }) {
  const [q, setQ] = useState('')
  const { datos } = useListaClientas('todas', useRetraso(q), 4)
  return (
    <div className="flex flex-col gap-2">
      <Buscador valor={q} alCambiar={setQ} etiqueta="Buscar por nombre o celular" />
      {datos?.clientas.map((c) => (
        <button key={c.id} type="button" onClick={() => alElegir(c.id)} className="rounded-xl bg-lino px-3.5 py-2.5 text-left hover:bg-salvia-claro">
          <Persona nombre={c.nombre} detalle={celular(c.celular)} chico tono="blanco" />
        </button>
      ))}
      {datos && !datos.clientas.length && <p className="text-sm text-chocolate-suave">No encontramos a nadie con ese dato.</p>}
      {alCrear && <Boton variante="suave" chico icono="mas" className="self-start" onClick={alCrear}>Crear clienta nueva</Boton>}
    </div>
  )
}
