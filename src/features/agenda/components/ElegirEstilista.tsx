import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { especialidad } from '../../catalogos/reglas'
import { useClienta } from '../../clientas/hooks/useClientas'

type Props = { servicio: string; clienta: string | null; valor: string | null; alElegir: (id: string) => void }

/** Solo quienes hacen el servicio; primero la favorita de la clienta. */
export function ElegirEstilista(props: Props) {
  return props.clienta ? <ConFavorita {...props} clienta={props.clienta} /> : <Lista {...props} />
}

function ConFavorita(props: Props & { clienta: string }) {
  const { datos: c } = useClienta(props.clienta)
  return <Lista {...props} favorita={c?.estilista_favorita_id} detalle={c && `Sugerida · ${c.visitas_con_favorita} de ${c.visitas} visitas con ella`} />
}

function Lista({ servicio, valor, alElegir, favorita, detalle }: Props & { favorita?: string | null; detalle?: string }) {
  const { estilistas, servicios, categorias } = useCatalogos()
  const opciones = estilistas.filter((e) => e.servicioIds.includes(servicio)).sort((a, b) => Number(b.id === favorita) - Number(a.id === favorita))
  if (!opciones.length) return <p className="text-sm text-chocolate-suave">Ninguna estilista tiene asignado ese servicio.</p>
  return (
    <div role="group" aria-label="Estilista" className="flex flex-col gap-2">
      {opciones.map((e) => (
        <button key={e.id} type="button" aria-pressed={valor === e.id} onClick={() => alElegir(e.id)}
          className={`flex min-h-[52px] items-center justify-between gap-3 rounded-[14px] border px-4 text-left text-sm ${
            valor === e.id ? 'border-salvia bg-salvia text-white' : 'border-salvia-borde bg-white hover:bg-lino'}`}>
          <span className="font-medium">{e.nombre}</span>
          <span className={`text-right text-[13px] ${valor === e.id ? '' : 'text-chocolate-suave'}`}>{e.id === favorita ? detalle : especialidad(e, servicios, categorias)}</span>
        </button>
      ))}
    </div>
  )
}
