import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { dinero, plural } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useReferidosAnio } from '../hooks/useBonos'

export function BonoReferido() {
  const { negocio } = useCatalogos()
  const { datos } = useReferidosAnio()
  return (
    <Tarjeta titulo="Bono de referido">
      <p className="text-sm text-chocolate-suave">
        Cuando una clienta trae a una amiga con su código: la amiga recibe {negocio.descuento_referida_pct}% en su primer servicio y quien la refiere recibe un bono de {dinero(negocio.bono_referidora)}. Se crea solo al registrar la primera atención.
      </p>
      {datos && (
        <div className="flex flex-wrap gap-3">
          <Etiqueta>{plural(datos.traidas, 'referida', 'referidas')} este año</Etiqueta>
          <Etiqueta>{datos.volvieron === 1 ? '1 ya volvió' : `${datos.volvieron} ya volvieron`}</Etiqueta>
        </div>
      )}
    </Tarjeta>
  )
}
