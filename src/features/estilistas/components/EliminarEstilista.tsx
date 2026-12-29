import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { Nota } from '../../../components/ui/Nota'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Seccion } from '../../../components/ui/Seccion'
import { plural, primerNombre } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import type { Estilista } from '../../catalogos/types'
import { useEliminarEstilista, usePendientes } from '../hooks/useEstilistas'

export function EliminarEstilista({ estilista, alCerrar }: { estilista: Estilista; alCerrar: () => void }) {
  const otras = useCatalogos().estilistas.filter((e) => e.id !== estilista.id)
  const [destino, setDestino] = useState<string | null>(null)
  const pendientes = usePendientes(estilista.id)
  const { ejecutar, ocupado } = useEliminarEstilista(alCerrar)
  const nombre = primerNombre(estilista.nombre)
  const falta = pendientes.datos === undefined || !otras.length || (pendientes.datos > 0 && !destino)
  return (
    <Panel titulo={`Eliminar a ${nombre}`} alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton variante="peligro" disabled={falta || ocupado} onClick={() => ejecutar(estilista.id, destino)}>Eliminar</Boton>
      </>}>
      <Estado consulta={pendientes}>
        {(n) => (
          <>
            <Nota tono="peligro">
              {otras.length
                ? `${nombre} deja de aparecer en la agenda y en la reserva por link. Su historial de ventas se conserva.`
                : 'Es la única estilista. Crea otra antes de eliminarla.'}
            </Nota>
            {n > 0 && otras.length > 0 && (
              <Seccion titulo={`¿A quién le pasamos ${plural(n, 'su cita pendiente', 'citas pendientes')}?`}>
                <Pastillas etiqueta="Reasignar a" valor={destino} alElegir={setDestino} opciones={otras.map((e) => ({ valor: e.id, texto: e.nombre }))} />
              </Seccion>
            )}
          </>
        )}
      </Estado>
    </Panel>
  )
}
