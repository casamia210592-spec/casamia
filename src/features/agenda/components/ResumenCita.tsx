import { Boton } from '../../../components/ui/Boton'
import { Nota } from '../../../components/ui/Nota'
import { Rejilla } from '../../../components/ui/Rejilla'
import { diaDe, fechaRelativa, horaDe } from '../../../lib/fechas'
import { celular, mayuscula, primerNombre } from '../../../lib/formato'
import { useSesion } from '../../auth/hooks/useSesion'
import { useEnviarRecordatorio } from '../hooks/useAgenda'
import { recordatorioDe, sePuedeRegistrar } from '../reglas'
import type { DetalleCita } from '../types'
import { EstadoRecordatorio } from './EstadoRecordatorio'

export function ResumenCita({ cita }: { cita: DetalleCita }) {
  const { esEstilista } = useSesion()
  const enviar = useEnviarRecordatorio(cita)
  const recordatorio = recordatorioDe(cita)
  return (
    <Rejilla tipo="dos">
      <Nota className="gap-0.5!">
        <span className="text-[13px] text-chocolate-suave">Cita{cita.origen === 'link' && ' · agendada por el link'}</span>
        <span className="font-medium">{mayuscula(fechaRelativa(diaDe(cita.inicio)))} · {horaDe(cita.inicio)}</span>
        <span className="text-[13px] text-chocolate-suave">{cita.servicio.nombre} · {cita.servicio.duracion_min} min · con {primerNombre(cita.estilista.nombre)}</span>
      </Nota>
      <Nota className="gap-1!">
        <span className="text-[13px] text-chocolate-suave">Recordatorio · {celular(cita.clienta.celular)}</span>
        <EstadoRecordatorio cita={cita} />
        {recordatorio && sePuedeRegistrar(cita) && !esEstilista && (
          <Boton variante="secundario" chico icono="whatsapp" disabled={enviar.ocupado} onClick={() => enviar.ejecutar(recordatorio)}>
            {recordatorio.estado === 'programado' ? 'Enviar' : 'Enviar otra vez'}
          </Boton>
        )}
      </Nota>
    </Rejilla>
  )
}
