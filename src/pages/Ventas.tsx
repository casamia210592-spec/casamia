import { useState } from 'react'
import { Encabezado } from '../components/ui/Encabezado'
import { Pestanas } from '../components/ui/Pestanas'
import { HistorialVentas } from '../features/ventas/components/HistorialVentas'
import { ListaPaquetes } from '../features/ventas/components/ListaPaquetes'
import { VentaRapida } from '../features/ventas/components/VentaRapida'

export default function Ventas() {
  const [pestana, setPestana] = useState<'rapida' | 'paquetes' | 'historial'>('rapida')
  return (
    <>
      <Encabezado titulo="Ventas" detalle="Productos, paquetes y membresías." />
      <Pestanas valor={pestana} alElegir={setPestana} opciones={[
        { valor: 'rapida', texto: 'Venta rápida' }, { valor: 'paquetes', texto: 'Paquetes y membresías' }, { valor: 'historial', texto: 'Historial' },
      ]} />
      {pestana === 'rapida' && <VentaRapida />}
      {pestana === 'paquetes' && <ListaPaquetes />}
      {pestana === 'historial' && <HistorialVentas />}
    </>
  )
}
