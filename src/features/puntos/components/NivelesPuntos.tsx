import { Rejilla } from '../../../components/ui/Rejilla'
import { dinero, numero, plural } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useConteos } from '../../clientas/hooks/useClientas'

export function NivelesPuntos() {
  const { niveles } = useCatalogos()
  const { datos } = useConteos()
  return (
    <Rejilla tipo="tres">
      {niveles.map((n, i) => {
        const siguiente = niveles[i + 1]
        const rango = !siguiente ? `Desde ${dinero(n.minimo_anual)} al año` : i === 0 ? `Hasta ${dinero(siguiente.minimo_anual)} al año` : `${dinero(n.minimo_anual)} a ${dinero(siguiente.minimo_anual)}`
        return (
          <section key={n.id} className="flex flex-col gap-2.5 rounded-2xl p-[22px]" style={{ backgroundColor: n.color }}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-titulo text-[17px] tracking-wide lowercase">{n.nombre}</h3>
              <span className="text-[13px] text-chocolate-suave">{plural(datos?.niveles[n.nombre] ?? 0, 'clienta', 'clientas')}</span>
            </div>
            <span className="text-[13px] text-chocolate-suave">{rango}</span>
            <span className="text-sm">{[n.multiplicador !== 1 && `Puntos x${numero(n.multiplicador)}`, n.beneficio].filter(Boolean).join(' · ')}</span>
          </section>
        )
      })}
    </Rejilla>
  )
}
