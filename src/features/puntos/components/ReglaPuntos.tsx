import { Contador } from '../../../components/ui/Contador'
import { Nota } from '../../../components/ui/Nota'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { dinero, plural } from '../../../lib/formato'
import { useSesion } from '../../auth/hooks/useSesion'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { puntosDeServicio } from '../../catalogos/reglas'
import { useCambiarRegla } from '../hooks/usePuntos'

export function ReglaPuntos() {
  const { negocio, servicios } = useCatalogos()
  const { esAdmin } = useSesion()
  const { ejecutar, ocupado } = useCambiarRegla()
  const ejemplo = servicios[0]
  return (
    <Tarjeta titulo="Regla de acumulación">
      <div className="flex flex-wrap items-center gap-3 text-base">
        <span>Cada <strong className="font-medium">$1.000 COP</strong> gastados suman</span>
        <Contador etiqueta="puntos" valor={negocio.puntos_por_mil} minimo={1} maximo={20} disabled={!esAdmin || ocupado} alCambiar={ejecutar} />
        <span>{negocio.puntos_por_mil === 1 ? 'punto' : 'puntos'}</span>
      </div>
      <Nota tono="salvia">
        <span>
          {ejemplo && <>Ejemplo: {ejemplo.nombre.toLowerCase()} de {dinero(ejemplo.precio)} suma <strong className="font-medium">{plural(Math.floor(puntosDeServicio(ejemplo, negocio.puntos_por_mil)), 'punto', 'puntos')}</strong>. </>}
          Los puntos vencen a los {plural(negocio.meses_vencen_puntos, 'mes', 'meses')}.
        </span>
      </Nota>
    </Tarjeta>
  )
}
