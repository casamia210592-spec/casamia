import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Panel } from '../../../components/ui/Panel'
import { useAccion } from '../../../hooks/useAccion'
import { diaDe, fechaCorta } from '../../../lib/fechas'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { descargarTarjeta } from '../imagenBono'
import { describirBono, ESTADOS_BONO, tarjetaDe } from '../reglas'
import type { Bono } from '../types'
import { TarjetaBono } from './TarjetaBono'

export function VerBono({ bono, alCerrar }: { bono: Bono; alCerrar: () => void }) {
  const { negocio } = useCatalogos()
  const tarjeta = tarjetaDe(bono, negocio.nombre)
  const { ejecutar, ocupado } = useAccion(descargarTarjeta, { exito: 'Tarjeta descargada para enviar por WhatsApp' })
  return (
    <Panel titulo={`Bono ${bono.codigo}`} alCerrar={alCerrar} pie={<Boton disabled={ocupado} onClick={() => ejecutar(tarjeta)}>Descargar para WhatsApp</Boton>}>
      <TarjetaBono datos={tarjeta} />
      <div className="flex flex-col gap-2.5">
        <Dato nombre="Estado"><Etiqueta tono={ESTADOS_BONO[bono.estado].tono}>{ESTADOS_BONO[bono.estado].texto}</Etiqueta></Dato>
        <Dato nombre="Bono">{describirBono(bono)}</Dato>
        <Dato nombre={bono.origen === 'referido' ? 'Regalo por referir' : 'Vendido'}>{fechaCorta(diaDe(bono.created_at))}</Dato>
        <Dato nombre="Vence">{fechaCorta(bono.vence)}</Dato>
      </div>
    </Panel>
  )
}
