import { Dato } from '../../../components/ui/Dato'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Tabla } from '../../../components/ui/Tabla'
import { fechaCorta } from '../../../lib/fechas'
import { describirBono, ESTADOS_BONO } from '../reglas'
import type { Bono } from '../types'

export function TablaBonos({ bonos, alVer }: { bonos: Bono[]; alVer: (b: Bono) => void }) {
  const codigo = (b: Bono) => (
    <button type="button" onClick={() => alVer(b)} className="min-h-11 font-medium underline decoration-salvia-medio underline-offset-4 hover:text-salvia-oscuro">{b.codigo}</button>
  )
  const estado = (b: Bono) => <Etiqueta tono={ESTADOS_BONO[b.estado].tono}>{ESTADOS_BONO[b.estado].texto}</Etiqueta>
  return (
    <Tabla filas={bonos} clave={(b) => b.id} vacio="Aún no se han vendido bonos."
      columnas={[
        { titulo: 'Código', celda: codigo }, { titulo: 'Bono', celda: describirBono }, { titulo: 'Compró', celda: (b) => b.compra },
        { titulo: 'Para', celda: (b) => b.para }, { titulo: 'Vence', celda: (b) => fechaCorta(b.vence) }, { titulo: 'Estado', celda: estado },
      ]}
      tarjeta={(b) => (
        <>
          <div className="flex items-center justify-between gap-2">{codigo(b)}{estado(b)}</div>
          <span>{describirBono(b)}</span>
          <Dato nombre={`De ${b.compra} para ${b.para}`}>{fechaCorta(b.vence)}</Dato>
        </>
      )} />
  )
}
