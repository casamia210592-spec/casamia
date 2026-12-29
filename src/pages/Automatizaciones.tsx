import { Encabezado } from '../components/ui/Encabezado'
import { Estado } from '../components/ui/Estado'
import { Rejilla } from '../components/ui/Rejilla'
import { ColaMensajes } from '../features/automatizaciones/components/ColaMensajes'
import { ResultadosEncuesta } from '../features/automatizaciones/components/ResultadosEncuesta'
import { TarjetaAutomatizacion } from '../features/automatizaciones/components/TarjetaAutomatizacion'
import { useAutomatizaciones } from '../features/automatizaciones/hooks/useAutomatizaciones'

export default function Automatizaciones() {
  const consulta = useAutomatizaciones()
  return (
    <>
      <Encabezado titulo="Automatizaciones" detalle="El detalle que llega antes de que lo pidan. Se preparan solos y los envías por WhatsApp con un toque." />
      <ColaMensajes />
      <Estado consulta={consulta}>
        {(lista) => <Rejilla tipo="dos">{lista.map((a) => <TarjetaAutomatizacion key={a.id} automatizacion={a} />)}</Rejilla>}
      </Estado>
      <ResultadosEncuesta />
    </>
  )
}
