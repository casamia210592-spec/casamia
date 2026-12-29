import { Pastillas } from '../../../components/ui/Pastillas'
import type { Conteos, FiltroClientas } from '../types'

const FILTROS: [FiltroClientas, string][] = [
  ['todas', 'Todas'], ['nueva', 'Nuevas'], ['frecuente', 'Frecuentes'], ['vip', 'VIP'],
  ['riesgo', 'En riesgo'], ['perdida', 'Perdidas'], ['cumple', 'Cumplen esta semana'],
]

export function FiltrosClientas({ valor, conteos, alElegir }: {
  valor: FiltroClientas
  conteos: Conteos | undefined
  alElegir: (f: FiltroClientas) => void
}) {
  return (
    <Pastillas etiqueta="Filtrar clientas" valor={valor} alElegir={alElegir}
      opciones={FILTROS.map(([codigo, texto]) => ({ valor: codigo, texto, detalle: conteos?.[codigo] }))} />
  )
}
