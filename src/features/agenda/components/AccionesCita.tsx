import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { useCambiarEstado } from '../hooks/useAgenda'
import type { DetalleCita } from '../types'

export function AccionesCita({ cita }: { cita: DetalleCita }) {
  const [confirmar, setConfirmar] = useState(false)
  const { ejecutar, ocupado } = useCambiarEstado()
  if (confirmar) {
    return (
      <div className="flex flex-wrap items-center gap-2.5 rounded-[14px] bg-peligro-claro p-4 text-sm">
        <span className="flex-1">¿Cancelar esta cita? La hora vuelve a quedar libre.</span>
        <Boton chico variante="secundario" onClick={() => setConfirmar(false)}>No</Boton>
        <Boton chico variante="peligro" disabled={ocupado} onClick={() => ejecutar(cita.id, 'cancelada')}>Sí, cancelar</Boton>
      </div>
    )
  }
  return (
    <div className="flex flex-wrap gap-2.5">
      {cita.estado === 'confirmada' && (
        <>
          <Boton chico variante="secundario" disabled={ocupado} onClick={() => ejecutar(cita.id, 'en_atencion')}>Iniciar atención</Boton>
          <Boton chico variante="suave" disabled={ocupado} onClick={() => ejecutar(cita.id, 'no_asistio')}>Marcar no asistió</Boton>
        </>
      )}
      <Boton chico variante="peligroSuave" onClick={() => setConfirmar(true)}>Cancelar cita</Boton>
    </div>
  )
}
