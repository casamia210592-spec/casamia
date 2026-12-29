import { Dato } from '../../../components/ui/Dato'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Tabla } from '../../../components/ui/Tabla'
import { horaDe } from '../../../lib/fechas'
import { dinero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import type { MovimientoCaja } from '../types'

const valor = (m: MovimientoCaja) => dinero(m.tipo === 'egreso' ? -m.valor : m.valor)
const tipo = (m: MovimientoCaja) => <Etiqueta tono={m.tipo === 'egreso' ? 'peligro' : 'exito'}>{m.tipo === 'egreso' ? 'Egreso' : 'Ingreso'}</Etiqueta>

export function TablaMovimientos({ movimientos }: { movimientos: MovimientoCaja[] }) {
  const { metodos } = useCatalogos()
  const metodo = (m: MovimientoCaja) => metodos.find((x) => x.codigo === m.metodo_pago)?.nombre ?? m.metodo_pago
  return (
    <Tabla filas={movimientos} clave={(m) => m.id} vacio="Aún no hay movimientos en esta caja."
      columnas={[
        { titulo: 'Hora', celda: (m) => <span className="whitespace-nowrap">{horaDe(m.created_at)}</span> },
        { titulo: 'Concepto', celda: (m) => m.concepto },
        { titulo: 'Tipo', celda: tipo },
        { titulo: 'Método', celda: metodo },
        { titulo: 'Valor', fuerte: true, derecha: true, celda: (m) => <span className="whitespace-nowrap">{valor(m)}</span> },
      ]}
      tarjeta={(m) => (
        <>
          <Dato nombre={<span className="font-medium text-chocolate">{m.concepto}</span>} fuerte><span className="whitespace-nowrap">{valor(m)}</span></Dato>
          <div className="flex items-center justify-between gap-2 text-chocolate-suave"><span>{horaDe(m.created_at)} · {metodo(m)}</span>{tipo(m)}</div>
        </>
      )} />
  )
}
