import { Boton } from '../../../components/ui/Boton'
import { SelectorDia } from '../../../components/ui/SelectorDia'
import { SelectorHora } from '../../../components/ui/SelectorHora'
import { primerNombre } from '../../../lib/formato'
import { useHorasPublicas, type Reserva } from '../hooks/useReserva'
import type { NegocioPublico, ServicioPublico } from '../types'
import { TituloPaso } from './TituloPaso'

export function PasoHora({ reserva: r, servicio, negocio }: { reserva: Reserva; servicio: ServicioPublico; negocio: NegocioPublico }) {
  const horas = useHorasPublicas(servicio.id, r.fecha, r.est?.id ?? null)
  return (
    <>
      <TituloPaso paso={3} detalle={`${servicio.nombre}${r.est ? ` con ${primerNombre(r.est.nombre)}` : ''}`}>elige día y hora</TituloPaso>
      <SelectorDia desde={negocio.hoy} cantidad={negocio.dias_agenda_publica + 1} diasAtencion={negocio.dias_atencion} valor={r.fecha} alElegir={r.elegirFecha} />
      <SelectorHora horas={horas.datos ?? []} cargando={horas.cargando} error={horas.error} valor={r.hora} alElegir={r.elegirHora} />
      <span className="text-[13px] text-chocolate-suave">Elige sin afán: todas estas horas están libres.</span>
      <Boton disabled={!r.hora || horas.cargando} onClick={r.seguir}>Continuar</Boton>
    </>
  )
}
