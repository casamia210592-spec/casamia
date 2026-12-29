import { Barra } from '../../../components/ui/Barra'
import { Dato } from '../../../components/ui/Dato'
import { Estado } from '../../../components/ui/Estado'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { useServiciosMes } from '../hooks/useReportes'

export function ServiciosVendidos() {
  const consulta = useServiciosMes()
  return (
    <Tarjeta titulo="Servicios más vendidos · mes">
      <Estado consulta={consulta}>
        {(lista) => lista.length ? (
          <ul className="flex flex-col gap-3.5">
            {lista.slice(0, 6).map((s) => (
              <li key={s.servicio} className="flex flex-col gap-1.5">
                <Dato nombre={<span className="text-chocolate">{s.servicio}</span>} fuerte>{s.cantidad}</Dato>
                <Barra porcentaje={(s.cantidad / lista[0].cantidad) * 100} />
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-chocolate-suave">Aún no hay servicios registrados este mes.</p>}
      </Estado>
    </Tarjeta>
  )
}
