import { DIAS, diaSemana, fechaLarga, numeroDia, sumarDias } from '../../lib/fechas'

/** Tira de días para elegir fecha; apaga los que el negocio no abre. */
export function SelectorDia({ desde, cantidad, diasAtencion, valor, alElegir }: {
  desde: string
  cantidad: number
  diasAtencion: number[]
  valor: string
  alElegir: (d: string) => void
}) {
  return (
    <div role="group" aria-label="Día" className="flex gap-2 overflow-x-auto pb-1">
      {Array.from({ length: cantidad }, (_, i) => sumarDias(desde, i)).map((d) => {
        const activo = d === valor
        return (
          <button key={d} type="button" aria-label={fechaLarga(d)} aria-pressed={activo} disabled={!diasAtencion.includes(diaSemana(d))} onClick={() => alElegir(d)}
            className={`flex h-[76px] w-16 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl border disabled:cursor-not-allowed disabled:opacity-40 ${
              activo ? 'border-salvia bg-salvia text-white' : 'border-linea bg-white hover:border-salvia-medio'}`}>
            <span className="text-xs">{DIAS[diaSemana(d)]}</span>
            <span className="font-titulo text-2xl">{numeroDia(d)}</span>
          </button>
        )
      })}
    </div>
  )
}
