import { Estado } from '../components/ui/Estado'
import { FlujoReserva } from '../features/publico/components/FlujoReserva'
import { useNegocioPublico } from '../features/publico/hooks/useNegocioPublico'

export default function Agendar() {
  const consulta = useNegocioPublico()
  return <Estado consulta={consulta}>{(negocio) => <FlujoReserva negocio={negocio} />}</Estado>
}
