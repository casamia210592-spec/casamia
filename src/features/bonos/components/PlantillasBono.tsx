import { Rejilla } from '../../../components/ui/Rejilla'
import type { Plantilla } from '../types'

export function PlantillasBono({ plantillas, alUsar }: { plantillas: Plantilla[]; alUsar: (p: Plantilla) => void }) {
  return (
    <Rejilla tipo="tres">
      {plantillas.map((p) => (
        <button key={p.id} type="button" onClick={() => alUsar(p)} className="overflow-hidden rounded-2xl bg-white text-left shadow-tarjeta hover:ring-2 hover:ring-salvia-claro">
          <span className="relative block h-24 overflow-hidden" style={{ backgroundColor: p.color }}>
            <span className="absolute -top-8 -right-5 size-[120px] rounded-full border border-white/50" />
            <span className="absolute -bottom-5 left-5 size-[60px] rounded-full bg-white/25" />
          </span>
          <span className="flex flex-col gap-1 p-4">
            <span className="font-titulo text-[17px]">{p.nombre}</span>
            <span className="text-[13px] text-chocolate-suave">{p.descripcion}</span>
          </span>
        </button>
      ))}
    </Rejilla>
  )
}
