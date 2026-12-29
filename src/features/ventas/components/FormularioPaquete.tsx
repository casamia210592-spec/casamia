import { useState } from 'react'
import { AreaTexto } from '../../../components/ui/AreaTexto'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Segmentos } from '../../../components/ui/Segmentos'
import { aNumero } from '../../../lib/formato'
import { useGuardarPaquete } from '../hooks/useVentas'
import type { Paquete } from '../types'

export function FormularioPaquete({ inicial, alCerrar }: { inicial?: Paquete; alCerrar: () => void }) {
  const [tipo, setTipo] = useState<'paquete' | 'membresia'>(inicial?.tipo === 'membresia' ? 'membresia' : 'paquete')
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [descripcion, setDescripcion] = useState(inicial?.descripcion ?? '')
  const [precio, setPrecio] = useState(String(inicial?.precio ?? ''))
  const [normal, setNormal] = useState(String(inicial?.valor_normal ?? ''))
  const [vigencia, setVigencia] = useState(String(inicial?.vigencia_dias ?? 30))
  const { ejecutar, ocupado } = useGuardarPaquete(alCerrar)
  const listo = nombre.trim() && aNumero(precio) !== null && aNumero(vigencia)
  const guardar = (activo: boolean) => ejecutar({
    tipo, nombre: nombre.trim(), descripcion: descripcion.trim(), precio: aNumero(precio)!, valor_normal: aNumero(normal), vigencia_dias: aNumero(vigencia)!, activo,
  }, inicial?.id)
  return (
    <Panel titulo={inicial ? 'Editar paquete' : 'Nuevo paquete'} alCerrar={alCerrar} pie={
      <>
        {inicial && <Boton variante="peligroSuave" className="md:mr-auto" disabled={ocupado} onClick={() => guardar(false)}>Dejar de vender</Boton>}
        <Boton disabled={!listo || ocupado} onClick={() => guardar(true)}>Guardar</Boton>
      </>}>
      <div><Segmentos etiqueta="Tipo" opciones={[{ valor: 'paquete', texto: 'Paquete' }, { valor: 'membresia', texto: 'Membresía' }]} valor={tipo} alElegir={setTipo} /></div>
      <Campo etiqueta="Nombre" value={nombre} alCambiar={setNombre} maxLength={80} />
      <AreaTexto etiqueta="Qué incluye" value={descripcion} alCambiar={setDescripcion} maxLength={300} />
      <Rejilla tipo="dos">
        <Campo etiqueta="Precio (COP)" inputMode="numeric" value={precio} alCambiar={setPrecio} />
        <Campo etiqueta="Valor por separado (COP)" inputMode="numeric" value={normal} alCambiar={setNormal} ayuda="Para mostrar el ahorro." />
        <Campo etiqueta="Vigencia (días)" inputMode="numeric" value={vigencia} alCambiar={setVigencia} />
      </Rejilla>
    </Panel>
  )
}
