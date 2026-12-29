import { useParams } from 'react-router-dom'
import { Estado } from '../components/ui/Estado'
import { FormularioEncuesta } from '../features/publico/components/FormularioEncuesta'
import { MarcoPublico } from '../features/publico/components/MarcoPublico'
import { useEncuesta } from '../features/publico/hooks/useEncuesta'
import { useNegocioPublico } from '../features/publico/hooks/useNegocioPublico'

export default function Encuesta() {
  const { token = '' } = useParams()
  const consulta = useEncuesta(token)
  const { datos: negocio } = useNegocioPublico()
  return (
    <MarcoPublico titulo="tu opinión" detalle={negocio?.nombre ?? ''}>
      <Estado consulta={consulta}>
        {(e) => e ? <FormularioEncuesta token={token} nombre={e.nombre} yaRespondida={e.respondida} /> : <p>No encontramos esta encuesta. Revisa que el enlace esté completo.</p>}
      </Estado>
    </MarcoPublico>
  )
}
