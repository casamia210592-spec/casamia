import { Estado } from '../../../components/ui/Estado'
import { diaSemana, lunesDe, sumarDias } from '../../../lib/fechas'
import { useSesion } from '../../auth/hooks/useSesion'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useBloqueos, useCitas } from '../hooks/useAgenda'
import { AgendaDia } from './AgendaDia'
import { AgendaSemana } from './AgendaSemana'

export function VistaAgenda({ vista, dia, alVerDia }: { vista: 'dia' | 'semana'; dia: string; alVerDia: (d: string) => void }) {
  const { esEstilista, estilistaId } = useSesion()
  const { estilistas, negocio } = useCatalogos()
  const desde = vista === 'dia' ? dia : lunesDe(dia)
  const hasta = vista === 'dia' ? dia : sumarDias(desde, 6)
  const citas = useCitas(desde, hasta)
  const { datos: bloqueos = [] } = useBloqueos(desde, hasta)

  return (
    <Estado consulta={citas}>
      {(lista) => vista === 'dia' ? (
        <AgendaDia dia={dia} citas={lista} bloqueos={bloqueos} estilistas={esEstilista ? estilistas.filter((e) => e.id === estilistaId) : estilistas} />
      ) : (
        <AgendaSemana citas={lista} alVerDia={alVerDia}
          dias={Array.from({ length: 7 }, (_, i) => sumarDias(desde, i)).filter((d) => negocio.dias_atencion.includes(diaSemana(d)))} />
      )}
    </Estado>
  )
}
