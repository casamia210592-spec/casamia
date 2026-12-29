import { Etiqueta } from '../../../components/ui/Etiqueta'
import { ESTADOS, type EstadoCita as Codigo } from '../types'

export function EstadoCita({ codigo }: { codigo: Codigo }) {
  return <Etiqueta tono={ESTADOS[codigo].tono} punto>{ESTADOS[codigo].texto}</Etiqueta>
}
