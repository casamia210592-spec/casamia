import { Encabezado } from '../components/ui/Encabezado'
import { Rejilla } from '../components/ui/Rejilla'
import { Subtitulo } from '../components/ui/Subtitulo'
import { CatalogoCanje } from '../features/puntos/components/CatalogoCanje'
import { MovimientosPuntos } from '../features/puntos/components/MovimientosPuntos'
import { NivelesPuntos } from '../features/puntos/components/NivelesPuntos'
import { ReglaPuntos } from '../features/puntos/components/ReglaPuntos'

export default function Puntos() {
  return (
    <>
      <Encabezado titulo="Puntos" detalle="Cada visita cuenta: suma puntos que la clienta cambia por servicios." />
      <Rejilla tipo="dos"><ReglaPuntos /><CatalogoCanje /></Rejilla>
      <Subtitulo>Niveles del año</Subtitulo>
      <NivelesPuntos />
      <Subtitulo>Movimientos recientes</Subtitulo>
      <MovimientosPuntos />
    </>
  )
}
