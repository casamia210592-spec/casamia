import { Boton } from '../../../components/ui/Boton'
import { BotonIcono } from '../../../components/ui/BotonIcono'
import { hoy, sumarDias } from '../../../lib/fechas'

export function NavegadorFecha({ dia, paso, alCambiar }: { dia: string; paso: number; alCambiar: (d: string) => void }) {
  return (
    <div className="flex items-center gap-1.5">
      <BotonIcono icono="volver" etiqueta={paso === 1 ? 'Día anterior' : 'Semana anterior'} className="bg-white" onClick={() => alCambiar(sumarDias(dia, -paso))} />
      <input type="date" aria-label="Fecha" value={dia} onChange={(e) => e.target.value && alCambiar(e.target.value)}
        className="h-11 min-w-0 rounded-full border border-salvia-borde bg-white px-3.5 text-base md:text-sm" />
      <BotonIcono icono="seguir" etiqueta={paso === 1 ? 'Día siguiente' : 'Semana siguiente'} className="bg-white" onClick={() => alCambiar(sumarDias(dia, paso))} />
      {dia !== hoy() && <Boton variante="suave" chico onClick={() => alCambiar(hoy())}>Hoy</Boton>}
    </div>
  )
}
