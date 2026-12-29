import { horaDe } from '../../lib/fechas'
import { Cargando } from './Cargando'

export function SelectorHora({ horas, cargando, error, valor, alElegir }: {
  horas: string[]
  cargando: boolean
  error?: string
  valor: string | null
  alElegir: (h: string) => void
}) {
  if (cargando) return <Cargando />
  if (error) return <p role="alert" className="text-sm text-peligro">{error}</p>
  if (!horas.length) return <p className="rounded-2xl bg-lino p-4 text-center text-sm text-chocolate-suave">No quedan horas libres ese día. Prueba con otro.</p>
  return (
    <div role="group" aria-label="Hora" className="grid grid-cols-3 gap-2">
      {horas.map((h) => (
        <button key={h} type="button" aria-pressed={valor === h} onClick={() => alElegir(h)}
          className={`min-h-12 rounded-full border text-sm ${valor === h ? 'border-salvia bg-salvia font-medium text-white' : 'border-linea bg-white hover:border-salvia-medio'}`}>
          {horaDe(h)}
        </button>
      ))}
    </div>
  )
}
