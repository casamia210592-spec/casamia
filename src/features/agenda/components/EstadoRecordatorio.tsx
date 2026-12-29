import { recordatorioDe } from '../reglas'
import { RECORDATORIO, type Cita } from '../types'

export function EstadoRecordatorio({ cita }: { cita: Pick<Cita, 'mensajes'> }) {
  const m = recordatorioDe(cita)
  if (!m) return <span className="text-[12.5px] text-chocolate-suave">Sin recordatorio</span>
  const e = RECORDATORIO[m.estado]
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12.5px] ${e.color}`}>
      <span className="size-2 shrink-0 rounded-full bg-current" />{e.texto}
    </span>
  )
}
