import { Indicador } from '../../../components/ui/Indicador'
import { Rejilla } from '../../../components/ui/Rejilla'
import { dineroCorto, plural } from '../../../lib/formato'
import type { Cita } from '../../agenda/types'
import { useSesion } from '../../auth/hooks/useSesion'
import { useConteos } from '../../clientas/hooks/useClientas'
import { useIngresosHoy } from '../hooks/useInicio'

export function IndicadoresHoy({ citas }: { citas: Cita[] | undefined }) {
  const { esEstilista } = useSesion()
  const { datos: ingresos } = useIngresosHoy()
  const { datos: conteos } = useConteos()
  const atendidas = citas?.filter((c) => c.estado === 'atendida').length ?? 0
  const nuevas = new Set(citas?.filter((c) => c.clienta.etiqueta === 'nueva').map((c) => c.clienta.id)).size
  return (
    <Rejilla tipo="indicadores">
      <Indicador icono="agenda" valor={citas?.length ?? '—'} texto={`citas hoy · ${plural(atendidas, 'atendida', 'atendidas')}`} />
      <Indicador icono="caja" valor={ingresos === undefined ? '—' : dineroCorto(ingresos)} texto={esEstilista ? 'en tus servicios de hoy' : 'ingresos del día'} />
      <Indicador icono="nueva" valor={citas ? nuevas : '—'} texto="clientas nuevas hoy" />
      <Indicador icono="torta" valor={conteos?.cumple ?? '—'} texto="cumpleaños esta semana" />
    </Rejilla>
  )
}
