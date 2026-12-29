import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Contador } from '../../../components/ui/Contador'
import { Nota } from '../../../components/ui/Nota'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { aCampoHora, deCampoHora, DIAS, SEMANA } from '../../../lib/fechas'
import { mayuscula, soloDigitos } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import type { Estilista } from '../../catalogos/types'
import { useGuardarEstilista } from '../hooks/useEstilistas'

const alternar = <T,>(lista: T[], v: T) => (lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v])

export function FormularioEstilista({ inicial, alCerrar }: { inicial?: Estilista; alCerrar: () => void }) {
  const { servicios, negocio } = useCatalogos()
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [celular, setCelular] = useState(inicial?.celular ?? '')
  const [elegidos, setElegidos] = useState(inicial?.servicioIds ?? [])
  const [dias, setDias] = useState(inicial?.dias ?? negocio.dias_atencion)
  const [entra, setEntra] = useState(aCampoHora(inicial?.entra_min ?? negocio.abre_min))
  const [sale, setSale] = useState(aCampoHora(inicial?.sale_min ?? negocio.cierra_min))
  const [comision, setComision] = useState(inicial?.comision_pct ?? 40)
  const { ejecutar, ocupado } = useGuardarEstilista(alCerrar)
  const desde = deCampoHora(entra)
  const hasta = deCampoHora(sale)
  const horarioMal = desde !== null && hasta !== null && hasta <= desde
  const listo = nombre.trim() && elegidos.length && dias.length && desde !== null && hasta !== null && !horarioMal
  const guardar = () => ejecutar({
    nombre, celular: soloDigitos(celular), dias: [...dias].sort(), entra: desde!, sale: hasta!, comision,
    servicios: elegidos.filter((id) => servicios.some((s) => s.id === id)),
  }, inicial?.id)

  return (
    <Panel titulo={inicial ? 'Editar estilista' : 'Nueva estilista'} alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!listo || ocupado} onClick={guardar}>Guardar estilista</Boton>
      </>}>
      <Campo etiqueta="Nombre completo" value={nombre} alCambiar={setNombre} maxLength={80} />
      <Campo etiqueta="Celular" inputMode="tel" value={celular} alCambiar={setCelular} />
      <Seccion titulo="Servicios que realiza">
        {servicios.length
          ? <Pastillas etiqueta="Servicios" valor={elegidos} alElegir={(id) => setElegidos((l) => alternar(l, id))} opciones={servicios.map((s) => ({ valor: s.id, texto: s.nombre }))} />
          : <Nota tono="alerta">Primero crea los servicios en el módulo Servicios.</Nota>}
      </Seccion>
      <Seccion titulo="Días de trabajo">
        <Pastillas etiqueta="Días" valor={dias} alElegir={(d) => setDias((l) => alternar(l, d))} opciones={SEMANA.map((d) => ({ valor: d, texto: mayuscula(DIAS[d]) }))} />
      </Seccion>
      <Rejilla tipo="dos">
        <Campo etiqueta="Entra" type="time" step={1800} value={entra} alCambiar={setEntra} />
        <Campo etiqueta="Sale" type="time" step={1800} value={sale} alCambiar={setSale} />
      </Rejilla>
      {horarioMal && <p role="alert" className="text-sm text-peligro">La hora de salida debe ser después de la entrada.</p>}
      <Seccion titulo="Comisión">
        <Contador etiqueta="comisión" unidad="%" paso={5} maximo={100} valor={comision} alCambiar={setComision} />
      </Seccion>
    </Panel>
  )
}
