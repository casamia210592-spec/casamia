import { Etiqueta } from '../../../components/ui/Etiqueta'
import { ETIQUETAS, type EtiquetaClienta as Codigo } from '../types'

export function EtiquetaClienta({ codigo }: { codigo: Codigo }) {
  const e = ETIQUETAS[codigo]
  return <Etiqueta tono={e.tono}>{e.texto}</Etiqueta>
}
