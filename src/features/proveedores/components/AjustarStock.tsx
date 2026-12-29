import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Dato } from '../../../components/ui/Dato'
import { Nota } from '../../../components/ui/Nota'
import { Panel } from '../../../components/ui/Panel'
import { Segmentos } from '../../../components/ui/Segmentos'
import { numero } from '../../../lib/formato'
import { useAjustarStock } from '../hooks/useProveedores'
import { aCantidad } from '../reglas'
import type { Producto } from '../types'

export function AjustarStock({ producto: p, alCerrar }: { producto: Producto; alCerrar: () => void }) {
  const [sentido, setSentido] = useState<'entra' | 'sale'>('entra')
  const [cantidad, setCantidad] = useState('')
  const [motivo, setMotivo] = useState('')
  const { ejecutar, ocupado } = useAjustarStock(alCerrar)
  const n = aCantidad(cantidad)
  const queda = p.stock + (sentido === 'entra' ? 1 : -1) * (n ?? 0)
  return (
    <Panel titulo={`Ajustar ${p.nombre}`} alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!n || queda < 0 || ocupado} onClick={() => ejecutar(p.id, sentido === 'entra' ? n! : -n!, motivo)}>Guardar</Boton>
      </>}>
      <div><Segmentos etiqueta="Movimiento" valor={sentido} alElegir={setSentido} opciones={[{ valor: 'entra', texto: 'Entra' }, { valor: 'sale', texto: 'Sale' }]} /></div>
      <Campo etiqueta={`Cantidad (${p.unidad})`} inputMode="decimal" value={cantidad} alCambiar={setCantidad} />
      <Campo etiqueta="Motivo" placeholder={sentido === 'entra' ? 'Ej. Llegó el pedido' : 'Ej. Uso en cabina'} value={motivo} alCambiar={setMotivo} maxLength={120} />
      <Nota tono={queda < 0 ? 'peligro' : 'normal'}>
        <Dato nombre="Hay">{numero(p.stock)} {p.unidad}</Dato>
        <Dato nombre="Queda" fuerte>{queda < 0 ? 'No alcanza' : `${numero(queda)} ${p.unidad}`}</Dato>
      </Nota>
    </Panel>
  )
}
