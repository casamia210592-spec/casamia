import { useState } from 'react'
import { AreaTexto } from '../../../components/ui/AreaTexto'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { soloDigitos } from '../../../lib/formato'
import { useGuardarProveedor } from '../hooks/useProveedores'
import type { Proveedor } from '../types'

export function FormularioProveedor({ inicial, alCerrar }: { inicial?: Proveedor; alCerrar: () => void }) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [nit, setNit] = useState(inicial?.nit ?? '')
  const [contacto, setContacto] = useState(inicial?.contacto ?? '')
  const [cel, setCel] = useState(inicial?.celular ?? '')
  const [productos, setProductos] = useState(inicial?.productos ?? '')
  const { ejecutar, ocupado } = useGuardarProveedor(alCerrar)
  const guardar = (activo: boolean) => ejecutar({
    nombre: nombre.trim(), nit: nit.trim() || null, contacto: contacto.trim() || null, celular: soloDigitos(cel) || null, productos: productos.trim() || null, activo,
  }, inicial?.id)
  return (
    <Panel titulo={inicial ? 'Editar proveedor' : 'Nuevo proveedor'} alCerrar={alCerrar} pie={
      <>
        {inicial && <Boton variante="peligroSuave" className="md:mr-auto" disabled={ocupado || !nombre.trim()} onClick={() => guardar(false)}>Quitar de la lista</Boton>}
        <Boton disabled={!nombre.trim() || ocupado} onClick={() => guardar(true)}>Guardar</Boton>
      </>}>
      <Campo etiqueta="Nombre" value={nombre} alCambiar={setNombre} maxLength={120} />
      <Campo etiqueta="NIT" value={nit} alCambiar={setNit} maxLength={20} />
      <Campo etiqueta="Persona de contacto" value={contacto} alCambiar={setContacto} maxLength={80} />
      <Campo etiqueta="Celular" inputMode="tel" value={cel} alCambiar={setCel} />
      <AreaTexto etiqueta="Qué le compramos" value={productos} alCambiar={setProductos} maxLength={300} />
    </Panel>
  )
}
