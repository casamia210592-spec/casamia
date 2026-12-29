import { usePaneles } from '../../../components/layout/paneles'
import { diaDe, horaDe, minutosDe } from '../../../lib/fechas'
import { PX_HORA, ubicar } from '../reglas'
import { ESTADOS, type Bloqueo, type Cita } from '../types'
import { EstadoRecordatorio } from './EstadoRecordatorio'

const RAYAS = 'bg-[repeating-linear-gradient(135deg,#f7f5f2_0,#f7f5f2_8px,var(--color-lino)_8px,var(--color-lino)_16px)]'

export function ColumnaEstilista({ dia, alto, abre, cierra, ahora, citas, bloqueos }: {
  dia: string
  alto: number
  abre: number
  cierra: number
  ahora: number | null
  citas: Cita[]
  bloqueos: Bloqueo[]
}) {
  const { abrir } = usePaneles()
  const lineaAhora = ahora !== null && ahora >= abre && ahora <= cierra ? ((ahora - abre) / 60) * PX_HORA : null
  return (
    <div className="relative border-l border-linea bg-[linear-gradient(to_bottom,transparent_71px,var(--color-linea)_71px)] bg-size-[100%_72px]" style={{ height: alto }}>
      {bloqueos.map((b) => {
        // Un bloqueo de varios días se recorta al día que se está viendo
        const p = ubicar(diaDe(b.inicio) < dia ? 0 : minutosDe(b.inicio), diaDe(b.fin) > dia ? 1440 : minutosDe(b.fin), abre, cierra)
        return p && (
          <div key={b.id} style={p} className={`absolute inset-x-1.5 overflow-hidden rounded-xl px-2.5 py-2 text-xs text-chocolate-suave ${RAYAS}`}>
            <strong className="font-medium">{b.tipo}</strong><br />{horaDe(b.inicio)} – {horaDe(b.fin)}
          </div>
        )
      })}
      {citas.map((c) => {
        const p = ubicar(minutosDe(c.inicio), minutosDe(c.fin) || 1440, abre, cierra)
        return p && (
          <button key={c.id} type="button" style={p} onClick={() => abrir({ tipo: 'cita', id: c.id })}
            className={`absolute inset-x-1.5 flex flex-col items-start gap-0.5 overflow-hidden rounded-xl px-2.5 py-1.5 text-left text-[12.5px] leading-tight hover:ring-2 hover:ring-salvia ${ESTADOS[c.estado].fondo}`}>
            <span className="text-[13px] font-medium">{c.clienta.nombre}</span>
            <span>{horaDe(c.inicio)} · {c.servicio.nombre}</span>
            <EstadoRecordatorio cita={c} />
          </button>
        )
      })}
      {lineaAhora !== null && <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 h-px bg-peligro-medio" style={{ top: lineaAhora }} />}
    </div>
  )
}
