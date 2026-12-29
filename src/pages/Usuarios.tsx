import { useState } from 'react'
import { Boton } from '../components/ui/Boton'
import { Encabezado } from '../components/ui/Encabezado'
import { Estado } from '../components/ui/Estado'
import { DatosNegocio } from '../features/usuarios/components/DatosNegocio'
import { FormularioUsuario } from '../features/usuarios/components/FormularioUsuario'
import { TablaUsuarios } from '../features/usuarios/components/TablaUsuarios'
import { usePermisos, useUsuarios } from '../features/usuarios/hooks/useUsuarios'
import type { Usuario } from '../features/usuarios/types'

export default function Usuarios() {
  const consulta = useUsuarios()
  const { datos: permisos } = usePermisos()
  const [editar, setEditar] = useState<Usuario | 'nuevo' | null>(null)
  const [negocio, setNegocio] = useState(false)
  return (
    <>
      <Encabezado titulo="Usuarios" detalle="Quién entra a la app y qué puede ver.">
        <Boton variante="secundario" onClick={() => setNegocio(true)}>Datos del negocio</Boton>
        <Boton icono="mas" disabled={!permisos} onClick={() => setEditar('nuevo')}>Nuevo usuario</Boton>
      </Encabezado>
      <Estado consulta={consulta}>{(usuarios) => <TablaUsuarios usuarios={usuarios} roles={permisos?.roles ?? []} alEditar={setEditar} />}</Estado>
      {editar && permisos && <FormularioUsuario inicial={editar === 'nuevo' ? undefined : editar} permisos={permisos} alCerrar={() => setEditar(null)} />}
      {negocio && <DatosNegocio alCerrar={() => setNegocio(false)} />}
    </>
  )
}
