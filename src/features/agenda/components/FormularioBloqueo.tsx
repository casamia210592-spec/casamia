import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Nota } from '../../../components/ui/Nota'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { Segmentos } from '../../../components/ui/Segmentos'
import { Selector } from '../../../components/ui/Selector'
import { horaDeMinutos, instante, sumarDias } from '../../../lib/fechas'
import { primerNombre } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useCrearBloqueo } from '../hooks/useAgenda'

export function FormularioBloqueo({ dia, alCerrar }: { dia: string; alCerrar: () => void }) {
  const { estilistas, tiposBloqueo, negocio } = useCatalogos()
  const [estilista, setEstilista] = useState(estilistas[0]?.id ?? null)
  const [tipo, setTipo] = useState(tiposBloqueo[0] ?? null)
  const [modo, setModo] = useState<'horas' | 'dias'>('horas')
  const [desde, setDesde] = useState(dia)
  const [hasta, setHasta] = useState(dia)
  const [entra, setEntra] = useState(String(12 * 60))
  const [sale, setSale] = useState(String(13 * 60))
  const guardar = useCrearBloqueo(alCerrar)
  const horas = Array.from({ length: (negocio.cierra_min - negocio.abre_min) / 30 + 1 }, (_, i) => negocio.abre_min + i * 30)
    .map((m) => ({ valor: String(m), texto: horaDeMinutos(m) }))
  const valido = estilista && tipo && (modo === 'horas' ? Number(sale) > Number(entra) : hasta >= desde)

  const enviar = () => guardar.ejecutar({
    estilista: estilista!, tipo: tipo!,
    inicio: modo === 'horas' ? instante(desde, Number(entra)) : instante(desde),
    fin: modo === 'horas' ? instante(desde, Number(sale)) : instante(sumarDias(hasta, 1)),
  })

  return (
    <Panel titulo="Bloquear horario" alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton onClick={enviar} disabled={!valido || guardar.ocupado}>Guardar bloqueo</Boton>
      </>}>
      <Seccion titulo="Estilista">
        <Pastillas etiqueta="Estilista" opciones={estilistas.map((e) => ({ valor: e.id, texto: primerNombre(e.nombre) }))} valor={estilista} alElegir={setEstilista} />
      </Seccion>
      <Seccion titulo="Motivo">
        <Pastillas etiqueta="Motivo" opciones={tiposBloqueo.map((t) => ({ valor: t, texto: t }))} valor={tipo} alElegir={setTipo} />
      </Seccion>
      <Seccion titulo="Cuándo">
        <Segmentos etiqueta="Duración" opciones={[{ valor: 'horas', texto: 'Unas horas' }, { valor: 'dias', texto: 'Días completos' }]} valor={modo} alElegir={setModo} />
        <Rejilla tipo="dos">
          <Campo etiqueta={modo === 'horas' ? 'Día' : 'Desde'} type="date" value={desde} alCambiar={(d) => { setDesde(d); if (hasta < d) setHasta(d) }} />
          {modo === 'dias' && <Campo etiqueta="Hasta (incluido)" type="date" min={desde} value={hasta} alCambiar={setHasta} />}
        </Rejilla>
        {modo === 'horas' && (
          <Rejilla tipo="dos">
            <Selector etiqueta="Desde" valor={entra} alCambiar={setEntra} opciones={horas} />
            <Selector etiqueta="Hasta" valor={sale} alCambiar={setSale} opciones={horas} />
          </Rejilla>
        )}
      </Seccion>
      <Nota><span className="text-[13px] text-chocolate-suave">Mientras dure el bloqueo, la agenda pública no ofrece esas horas.</span></Nota>
    </Panel>
  )
}
