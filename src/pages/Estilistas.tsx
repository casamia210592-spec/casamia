import { useState } from 'react'
import { Boton } from '../components/ui/Boton'
import { Encabezado } from '../components/ui/Encabezado'
import { Rejilla } from '../components/ui/Rejilla'
import { useCatalogos } from '../features/catalogos/hooks/useCatalogos'
import type { Estilista } from '../features/catalogos/types'
import { EliminarEstilista } from '../features/estilistas/components/EliminarEstilista'
import { FormularioEstilista } from '../features/estilistas/components/FormularioEstilista'
import { Liquidacion } from '../features/estilistas/components/Liquidacion'
import { TarjetaEstilista } from '../features/estilistas/components/TarjetaEstilista'
import { useDesempenoMes } from '../features/estilistas/hooks/useEstilistas'
import { plural } from '../lib/formato'

export default function Estilistas() {
  const { estilistas } = useCatalogos()
  const { datos: desempeno = [] } = useDesempenoMes()
  const [editar, setEditar] = useState<Estilista | 'nueva' | null>(null)
  const [eliminar, setEliminar] = useState<Estilista | null>(null)
  return (
    <>
      <Encabezado titulo="Estilistas" detalle={`${plural(estilistas.length, 'estilista', 'estilistas')} · cifras de este mes`}>
        <Boton icono="mas" onClick={() => setEditar('nueva')}>Nueva estilista</Boton>
      </Encabezado>
      {estilistas.length ? (
        <Rejilla tipo="cuatro">
          {estilistas.map((e) => (
            <TarjetaEstilista key={e.id} estilista={e} desempeno={desempeno.find((d) => d.estilista_id === e.id)}
              alEditar={() => setEditar(e)} alEliminar={() => setEliminar(e)} />
          ))}
        </Rejilla>
      ) : <p className="rounded-2xl bg-white p-8 text-center text-sm text-chocolate-suave shadow-tarjeta">Crea la primera estilista para poder agendar citas.</p>}
      <Liquidacion />
      {editar && <FormularioEstilista inicial={editar === 'nueva' ? undefined : editar} alCerrar={() => setEditar(null)} />}
      {eliminar && <EliminarEstilista estilista={eliminar} alCerrar={() => setEliminar(null)} />}
    </>
  )
}
