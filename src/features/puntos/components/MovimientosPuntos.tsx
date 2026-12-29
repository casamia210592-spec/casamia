import { Dato } from '../../../components/ui/Dato'
import { Estado } from '../../../components/ui/Estado'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Tabla } from '../../../components/ui/Tabla'
import { diaDe, fechaCorta } from '../../../lib/fechas'
import { numero } from '../../../lib/formato'
import { useMovimientosPuntos } from '../hooks/usePuntos'
import { TIPOS, type MovimientoPuntos } from '../types'

const signo = (m: MovimientoPuntos) => (m.puntos > 0 ? '+' : '−') + numero(Math.abs(m.puntos))
const tipo = (m: MovimientoPuntos) => <Etiqueta tono={TIPOS[m.tipo].tono}>{TIPOS[m.tipo].texto}</Etiqueta>
const fecha = (m: MovimientoPuntos) => fechaCorta(diaDe(m.created_at))

export function MovimientosPuntos() {
  const consulta = useMovimientosPuntos()
  return (
    <Estado consulta={consulta}>
      {(filas) => (
        <Tabla filas={filas} clave={(m) => m.id} vacio="Los puntos aparecerán aquí con la primera atención registrada."
          columnas={[
            { titulo: 'Fecha', celda: fecha },
            { titulo: 'Clienta', fuerte: true, celda: (m) => m.clienta.nombre },
            { titulo: 'Detalle', celda: (m) => m.detalle },
            { titulo: 'Tipo', celda: tipo },
            { titulo: 'Puntos', fuerte: true, derecha: true, celda: signo },
          ]}
          tarjeta={(m) => (
            <>
              <div className="flex items-center justify-between gap-2"><span className="font-medium">{m.clienta.nombre}</span>{tipo(m)}</div>
              <Dato nombre={`${fecha(m)} · ${m.detalle}`} fuerte>{signo(m)}</Dato>
            </>
          )} />
      )}
    </Estado>
  )
}
