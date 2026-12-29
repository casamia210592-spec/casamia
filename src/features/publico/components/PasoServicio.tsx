import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { dinero } from '../../../lib/formato'
import { useServiciosPublicos, type Reserva } from '../hooks/useReserva'
import { OpcionReserva } from './OpcionReserva'
import { TituloPaso } from './TituloPaso'

export function PasoServicio({ reserva: r }: { reserva: Reserva }) {
  const consulta = useServiciosPublicos()
  return (
    <>
      <TituloPaso paso={1}>¿qué te quieres hacer?</TituloPaso>
      <Estado consulta={consulta}>
        {(servicios) => servicios.length ? (
          <div className="flex flex-col gap-2.5">
            {servicios.map((s) => (
              <OpcionReserva key={s.id} activa={r.svc?.id === s.id} alElegir={() => r.elegirServicio(s)} titulo={s.nombre} detalle={`${s.duracion_min} min`}
                derecha={<span className="font-medium">{dinero(s.precio)}</span>} />
            ))}
          </div>
        ) : <p className="rounded-2xl bg-white p-6 text-center text-sm text-chocolate-suave">Por ahora no hay servicios para reservar por aquí. Escríbenos y te ayudamos.</p>}
      </Estado>
      <Boton disabled={!r.svc} onClick={r.seguir}>Continuar</Boton>
    </>
  )
}
