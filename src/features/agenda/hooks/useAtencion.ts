import { useState } from 'react'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { puntosDeServicio } from '../../catalogos/reglas'
import type { DetalleCita } from '../types'
import { useRegistrarAtencion } from './useAgenda'

/** Estado del cobro de una cita: servicios, estilista, pago y totales. */
export function useAtencion(cita: DetalleCita, alTerminar: () => void) {
  const { servicios, metodos, negocio, niveles } = useCatalogos()
  const [elegidos, setElegidos] = useState<string[]>([cita.servicio.id])
  const [estilista, setEstilista] = useState(cita.estilista.id)
  const [metodo, setMetodo] = useState<string | null>(null)
  const [nota, setNota] = useState('')
  const [codigoBono, setCodigoBono] = useState('')
  const { ejecutar, ocupado } = useRegistrarAtencion(alTerminar)

  const items = servicios.filter((s) => elegidos.includes(s.id))
  const subtotal = items.reduce((a, s) => a + s.precio, 0)
  const descuento = Math.round((subtotal * cita.descuento_pct) / 100)
  const total = subtotal - descuento
  const suma = metodo === null || metodos.find((m) => m.codigo === metodo)?.cuenta_ingreso
  const multiplicador = niveles.find((n) => n.nombre === cita.clienta.nivel)?.multiplicador ?? 1
  const base = items.reduce((a, s) => a + puntosDeServicio(s, negocio.puntos_por_mil), 0)
  const puntos = suma && subtotal ? Math.floor(((base * total) / subtotal) * multiplicador) : 0

  return {
    elegidos, estilista, metodo, nota, codigoBono, items, descuento, total, puntos, ocupado,
    setEstilista, setMetodo, setNota, setCodigoBono,
    alternarServicio: (id: string) => setElegidos((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])),
    listo: Boolean(items.length && metodo && (metodo !== 'bono' || codigoBono.trim())),
    registrar: () => metodo && ejecutar({ cita: cita.id, servicios: items.map((s) => s.id), estilista, metodo, nota, codigoBono }),
  }
}
export type Atencion = ReturnType<typeof useAtencion>
