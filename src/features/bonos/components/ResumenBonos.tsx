import { Indicador } from '../../../components/ui/Indicador'
import { Rejilla } from '../../../components/ui/Rejilla'
import { dineroCorto } from '../../../lib/formato'
import { useResumenBonos } from '../hooks/useBonos'

export function ResumenBonos() {
  const { datos: r } = useResumenBonos()
  return (
    <Rejilla tipo="indicadores">
      <Indicador valor={r?.vendidos ?? '—'} texto="vendidos este mes" />
      <Indicador valor={r ? dineroCorto(r.valor) : '—'} texto="valor vendido" />
      <Indicador valor={r?.redimidos ?? '—'} texto="redimidos este mes" />
      <Indicador valor={r?.vencidos ?? '—'} texto="vencidos sin usar" />
    </Rejilla>
  )
}
