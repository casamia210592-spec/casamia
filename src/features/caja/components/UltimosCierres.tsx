import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { diaDe, fechaCorta } from '../../../lib/fechas'
import { dinero } from '../../../lib/formato'
import { useCierres } from '../hooks/useCaja'

export function UltimosCierres() {
  const { datos = [] } = useCierres()
  return (
    <Tarjeta titulo="Últimos cierres">
      <ListaSimple filas={datos} clave={(c) => c.id} vacio="Aún no hay cierres."
        izquierda={(c) => <>{fechaCorta(diaDe(c.cerrada_en!))}<br /><span className="text-[13px] text-chocolate-suave">{c.cerrada_por}</span></>}
        derecha={(c) => <span className={`text-right ${c.diferencia ? 'text-peligro' : ''}`}>{dinero(c.contado ?? 0)}<br /><span className="text-[13px]">{c.diferencia ? `diferencia ${dinero(c.diferencia)}` : 'cuadró'}</span></span>} />
    </Tarjeta>
  )
}
