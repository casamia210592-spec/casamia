import { usePaneles } from '../components/layout/paneles'
import { Boton } from '../components/ui/Boton'
import { Encabezado } from '../components/ui/Encabezado'
import { Estado } from '../components/ui/Estado'
import { Rejilla } from '../components/ui/Rejilla'
import { Subtitulo } from '../components/ui/Subtitulo'
import { useCitas } from '../features/agenda/hooks/useAgenda'
import { useSesion } from '../features/auth/hooks/useSesion'
import { useCatalogos } from '../features/catalogos/hooks/useCatalogos'
import { CitasDeHoy } from '../features/inicio/components/CitasDeHoy'
import { IndicadoresHoy } from '../features/inicio/components/IndicadoresHoy'
import { ParaQueVuelvan } from '../features/inicio/components/ParaQueVuelvan'
import { fechaLarga, hoy, minutosDe } from '../lib/fechas'
import { primerNombre } from '../lib/formato'

const saludo = () => {
  const h = minutosDe(new Date().toISOString()) / 60
  return h < 12 ? 'buenos días' : h < 19 ? 'buenas tardes' : 'buenas noches'
}

export default function Inicio() {
  const { abrir } = usePaneles()
  const { nombre, esEstilista, puede } = useSesion()
  const { negocio } = useCatalogos()
  const citas = useCitas(hoy())
  const tabla = (
    <div className="flex flex-col gap-3.5">
      <Subtitulo>{esEstilista ? 'Mis clientas de hoy' : 'Clientas de hoy'}</Subtitulo>
      <Estado consulta={citas}>{(lista) => <CitasDeHoy citas={lista} />}</Estado>
    </div>
  )
  return (
    <>
      <Encabezado titulo={`${saludo()}, ${primerNombre(nombre).toLowerCase()}`}
        detalle={esEstilista ? 'Tu agenda de hoy y lo que le gusta a cada clienta.' : `${fechaLarga(hoy())} · así va el día en ${negocio.nombre}.`}>
        {!esEstilista && puede('agenda') && <Boton icono="mas" onClick={() => abrir({ tipo: 'nuevaCita' })}>Nueva cita</Boton>}
      </Encabezado>
      <IndicadoresHoy citas={citas.datos} />
      {esEstilista ? tabla : <Rejilla tipo="lateral">{tabla}<ParaQueVuelvan /></Rejilla>}
    </>
  )
}
