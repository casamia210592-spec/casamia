import { Estado } from '../components/ui/Estado'
import { VistaCaja } from '../features/caja/components/VistaCaja'
import { useCaja } from '../features/caja/hooks/useCaja'

export default function Caja() {
  const consulta = useCaja()
  return <Estado consulta={consulta}>{(estado) => <VistaCaja estado={estado} />}</Estado>
}
