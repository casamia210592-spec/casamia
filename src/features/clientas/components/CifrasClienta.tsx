import { dinero } from '../../../lib/formato'
import type { Clienta } from '../types'

export function CifrasClienta({ clienta: c }: { clienta: Clienta }) {
  const cifras = [
    [dinero(c.total), 'total gastado'],
    [c.visitas, 'visitas'],
    [c.frecuencia_dias ? `c/ ${c.frecuencia_dias} d` : '—', 'frecuencia'],
    [c.dias_sin_venir === null ? '—' : c.dias_sin_venir === 0 ? 'hoy' : `${c.dias_sin_venir} d`, 'última visita'],
  ]
  return (
    <dl className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
      {cifras.map(([valor, texto]) => (
        <div key={texto} className="flex flex-col-reverse justify-end gap-0.5 rounded-[14px] bg-lino p-3.5">
          <dt className="text-[13px] text-chocolate-suave">{texto}</dt>
          <dd className="font-titulo text-xl font-light">{valor}</dd>
        </div>
      ))}
    </dl>
  )
}
