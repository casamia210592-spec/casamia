import { Estado } from '../../../components/ui/Estado'
import { Nota } from '../../../components/ui/Nota'
import { diaDe, fechaCorta } from '../../../lib/fechas'
import { dinero, primerNombre } from '../../../lib/formato'
import { useVisitas } from '../hooks/useClientas'

export function FichaHistorial({ id }: { id: string }) {
  const consulta = useVisitas(id)
  return (
    <Estado consulta={consulta}>
      {(visitas) => visitas.length ? (
        <ul className="flex flex-col gap-2.5">
          {visitas.map((v) => (
            <li key={v.id}>
              <Nota className="gap-1!">
                <div className="flex justify-between gap-3 font-medium"><span>{fechaCorta(diaDe(v.created_at))}</span><span>{dinero(v.total)}</span></div>
                <span>{v.venta_items.map((i) => i.descripcion).join(' + ')}{v.estilista && ` · con ${primerNombre(v.estilista.nombre)}`}</span>
                {v.nota && <span className="text-[13px] text-chocolate-suave">{v.nota}</span>}
              </Nota>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-chocolate-suave">Aún no tiene visitas ni compras.</p>}
    </Estado>
  )
}
