import { Boton } from '../../../components/ui/Boton'
import { Nota } from '../../../components/ui/Nota'
import { Panel } from '../../../components/ui/Panel'
import { useAviso } from '../../../hooks/avisos'
import { useCitasPorEnlace } from '../hooks/useAgenda'

export function EnlacePublico({ alCerrar }: { alCerrar: () => void }) {
  const avisar = useAviso()
  const { datos } = useCitasPorEnlace()
  const enlace = `${window.location.origin}/agendar`
  const copiar = () => navigator.clipboard.writeText(enlace).then(() => avisar('Enlace copiado'), () => avisar('No pudimos copiar el enlace'))
  return (
    <Panel titulo="Link para que se agenden solas" alCerrar={alCerrar}>
      <Nota tono="salvia">
        <span className="font-titulo text-xl break-all">{enlace.replace(/^https?:\/\//, '')}</span>
        <span className="text-[13px] text-salvia-oscuro">Compártelo en Instagram, WhatsApp Business y Google.</span>
      </Nota>
      <Boton variante="secundario" onClick={copiar}>Copiar link</Boton>
      <Boton onClick={() => window.open('/agendar', '_blank', 'noopener')}>Abrir vista de la clienta</Boton>
      {datos && (
        <Nota><span className="text-[13px] text-chocolate-suave">
          Este mes {datos.enlace} de {datos.todas} citas llegaron por el link{datos.todas > 0 && ` (${Math.round((datos.enlace / datos.todas) * 100)}%)`}.
        </span></Nota>
      )}
    </Panel>
  )
}
