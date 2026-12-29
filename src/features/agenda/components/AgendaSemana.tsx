import { usePaneles } from '../../../components/layout/paneles'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { diaDe, DIAS, diaSemana, horaDe, hoy, numeroDia } from '../../../lib/fechas'
import { plural, primerNombre } from '../../../lib/formato'
import type { Cita } from '../types'

const VISIBLES = 6

export function AgendaSemana({ dias, citas, alVerDia }: { dias: string[]; citas: Cita[]; alVerDia: (d: string) => void }) {
  const { abrir } = usePaneles()
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
      {dias.map((d) => {
        const suyas = citas.filter((c) => diaDe(c.inicio) === d)
        return (
          <section key={d} className={`flex min-w-0 flex-col gap-2 rounded-2xl bg-white p-3.5 shadow-tarjeta ${d === hoy() ? 'ring-2 ring-salvia' : ''}`}>
            <button type="button" onClick={() => alVerDia(d)} className="flex min-h-11 items-center justify-between gap-2 text-left hover:text-salvia-oscuro">
              <span className="font-titulo text-base">{DIAS[diaSemana(d)]} {numeroDia(d)}</span>
              <Etiqueta>{plural(suyas.length, 'cita', 'citas')}</Etiqueta>
            </button>
            {suyas.slice(0, VISIBLES).map((c) => (
              <button key={c.id} type="button" onClick={() => abrir({ tipo: 'cita', id: c.id })}
                className="flex flex-col gap-0.5 rounded-[10px] bg-lino px-2.5 py-2 text-left text-[13px] hover:bg-salvia-claro">
                <span className="font-medium">{horaDe(c.inicio)} · {c.clienta.nombre}</span>
                <span className="text-chocolate-suave">{c.servicio.nombre} · {primerNombre(c.estilista.nombre)}</span>
              </button>
            ))}
            {suyas.length > VISIBLES && (
              <button type="button" onClick={() => alVerDia(d)} className="min-h-11 text-left text-[13px] text-salvia-oscuro">+ {suyas.length - VISIBLES} más</button>
            )}
          </section>
        )
      })}
    </div>
  )
}
