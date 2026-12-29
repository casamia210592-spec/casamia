import { useState } from 'react'
import { usePaneles } from '../../../components/layout/paneles'
import { Boton } from '../../../components/ui/Boton'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Seccion } from '../../../components/ui/Seccion'
import { SelectorDia } from '../../../components/ui/SelectorDia'
import { SelectorHora } from '../../../components/ui/SelectorHora'
import { hoy } from '../../../lib/fechas'
import { dinero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { BuscarClienta } from '../../clientas/components/BuscarClienta'
import { useAgendar, useHoras } from '../hooks/useAgenda'
import { ElegirEstilista } from './ElegirEstilista'

export function NuevaCita({ clientaId }: { clientaId?: string }) {
  const { abrir, cerrar } = usePaneles()
  const { servicios, negocio } = useCatalogos()
  const [clienta, setClienta] = useState<string | null>(clientaId ?? null)
  const [servicioId, setServicioId] = useState<string | null>(null)
  const [estilista, setEstilista] = useState<string | null>(null)
  const [dia, setDia] = useState(hoy())
  const [hora, setHora] = useState<string | null>(null)
  const horas = useHoras(servicioId, dia, estilista)
  const guardar = useAgendar(cerrar)
  const servicio = servicios.find((s) => s.id === servicioId)

  return (
    <Panel titulo="Nueva cita" alCerrar={cerrar} pie={
      <>
        <Boton variante="secundario" onClick={cerrar}>Cancelar</Boton>
        <Boton disabled={!clienta || !servicioId || !estilista || !hora || guardar.ocupado}
          onClick={() => guardar.ejecutar({ clienta: clienta!, servicio: servicioId!, estilista: estilista!, inicio: hora! })}>
          {guardar.ocupado ? 'Agendando…' : 'Agendar cita'}
        </Boton>
      </>}>
      <Seccion titulo="Clienta">
        <BuscarClienta valor={clienta} alElegir={setClienta} alCrear={() => abrir({ tipo: 'formClienta', paraCita: true })} />
      </Seccion>
      <Seccion titulo="Servicio">
        {servicios.length ? (
          <Pastillas etiqueta="Servicio" opciones={servicios.map((s) => ({ valor: s.id, texto: s.nombre }))} valor={servicioId}
            alElegir={(id) => { setServicioId(id); setEstilista(null); setHora(null) }} />
        ) : <p className="text-sm text-chocolate-suave">Aún no hay servicios. Créalos en el módulo Servicios.</p>}
        {servicio && <p className="text-[13px] text-chocolate-suave">Duración: <strong className="font-medium">{servicio.duracion_min} min</strong> · {dinero(servicio.precio)}</p>}
      </Seccion>
      {servicioId && (
        <Seccion titulo="Estilista">
          <ElegirEstilista servicio={servicioId} clienta={clienta} valor={estilista} alElegir={(id) => { setEstilista(id); setHora(null) }} />
        </Seccion>
      )}
      {estilista && (
        <Seccion titulo="Día y hora disponible">
          <SelectorDia desde={hoy()} cantidad={30} diasAtencion={negocio.dias_atencion} valor={dia} alElegir={(d) => { setDia(d); setHora(null) }} />
          <SelectorHora horas={(horas.datos ?? []).map((h) => h.inicio)} cargando={horas.cargando} error={horas.error} valor={hora} alElegir={setHora} />
        </Seccion>
      )}
    </Panel>
  )
}
