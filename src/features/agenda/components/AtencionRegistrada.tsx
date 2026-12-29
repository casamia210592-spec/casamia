import { Nota } from '../../../components/ui/Nota'
import { dinero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { resumenAtencion } from '../reglas'
import type { DetalleCita } from '../types'

export function AtencionRegistrada({ venta }: { venta: NonNullable<DetalleCita['venta']> }) {
  const { metodos } = useCatalogos()
  const metodo = metodos.find((m) => m.codigo === venta.metodo_pago)?.nombre ?? venta.metodo_pago
  return (
    <Nota tono="exito">
      <span className="font-medium">Atención registrada</span>
      <span>{[resumenAtencion(venta), dinero(venta.total), metodo, venta.nota].filter(Boolean).join(' · ')}</span>
    </Nota>
  )
}
