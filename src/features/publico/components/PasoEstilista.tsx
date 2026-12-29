import { Avatar } from '../../../components/ui/Avatar'
import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { useEstilistasPublicas, type Reserva } from '../hooks/useReserva'
import type { ServicioPublico } from '../types'
import { OpcionReserva } from './OpcionReserva'
import { TituloPaso } from './TituloPaso'

export function PasoEstilista({ reserva: r, servicio }: { reserva: Reserva; servicio: ServicioPublico }) {
  const consulta = useEstilistasPublicas(servicio.id)
  return (
    <>
      <TituloPaso paso={2} detalle={servicio.nombre}>¿con quién?</TituloPaso>
      <Estado consulta={consulta}>
        {(estilistas) => (
          <div className="flex flex-col gap-2.5">
            <OpcionReserva activa={r.est === null} alElegir={() => r.elegirEstilista(null)} titulo="La primera disponible" detalle="Más opciones de horario" />
            {estilistas.map((e) => (
              <OpcionReserva key={e.id} activa={r.est?.id === e.id} alElegir={() => r.elegirEstilista(e)} titulo={e.nombre} detalle={e.especialidad} izquierda={<Avatar nombre={e.nombre} />} />
            ))}
          </div>
        )}
      </Estado>
      <Boton disabled={r.est === undefined} onClick={r.seguir}>Continuar</Boton>
    </>
  )
}
