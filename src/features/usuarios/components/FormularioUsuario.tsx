import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Casilla } from '../../../components/ui/Casilla'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Seccion } from '../../../components/ui/Seccion'
import { Selector } from '../../../components/ui/Selector'
import type { Rol } from '../../auth/types'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useGuardarUsuario } from '../hooks/useUsuarios'
import { CLAVE_MINIMA, moduloPermitido, usuarioCompleto } from '../reglas'
import type { DatosUsuario, Permisos, Usuario } from '../types'

const VACIO: DatosUsuario = { nombre: '', correo: '', clave: '', rol: 'recepcion', modulos: [], estilista: null }

export function FormularioUsuario({ inicial, permisos, alCerrar }: { inicial?: Usuario; permisos: Permisos; alCerrar: () => void }) {
  const { estilistas } = useCatalogos()
  const porDefecto = (rol: Rol) => permisos.roles.find((r) => r.codigo === rol)?.modulos ?? []
  const [d, setD] = useState<DatosUsuario>(() => inicial
    ? { ...VACIO, nombre: inicial.nombre, correo: inicial.correo, rol: inicial.rol, modulos: inicial.modulos, estilista: inicial.estilista_id }
    : { ...VACIO, modulos: porDefecto('recepcion') })
  const cambiar = (c: Partial<DatosUsuario>) => setD((x) => ({ ...x, ...c }))
  const { ejecutar, ocupado } = useGuardarUsuario(inicial, alCerrar)
  const alternar = (codigo: string, si: boolean) => cambiar({ modulos: si ? [...d.modulos, codigo] : d.modulos.filter((m) => m !== codigo) })

  return (
    <Panel titulo={inicial ? 'Editar usuario' : 'Nuevo usuario'} alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!usuarioCompleto(d, !inicial) || ocupado}
          onClick={() => ejecutar({ ...d, nombre: d.nombre.trim(), correo: d.correo.trim().toLowerCase(), estilista: d.rol === 'estilista' ? d.estilista : null })}>
          {ocupado ? 'Guardando…' : 'Guardar usuario'}
        </Boton>
      </>}>
      <Campo etiqueta="Nombre" autoComplete="off" value={d.nombre} alCambiar={(nombre) => cambiar({ nombre })} maxLength={80} />
      <Campo etiqueta="Correo" type="email" autoComplete="off" value={d.correo} alCambiar={(correo) => cambiar({ correo })} />
      <Campo etiqueta={inicial ? 'Contraseña nueva (opcional)' : 'Contraseña inicial'} type="password" autoComplete="new-password" value={d.clave}
        alCambiar={(clave) => cambiar({ clave })} ayuda={`Mínimo ${CLAVE_MINIMA} caracteres.${inicial ? ' Déjala vacía para no cambiarla.' : ''}`} />
      <Seccion titulo="Rol">
        <Pastillas etiqueta="Rol" valor={d.rol} alElegir={(rol) => cambiar({ rol, modulos: porDefecto(rol) })} opciones={permisos.roles.map((r) => ({ valor: r.codigo, texto: r.nombre }))} />
      </Seccion>
      {d.rol === 'estilista' && (
        <Selector etiqueta="¿Qué estilista es?" vacio="Elige una estilista" valor={d.estilista ?? ''} alCambiar={(e) => cambiar({ estilista: e || null })}
          opciones={estilistas.map((e) => ({ valor: e.id, texto: e.nombre }))} />
      )}
      <Seccion titulo="Qué puede ver">
        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
          {permisos.modulos.map((m) => {
            const fijo = !moduloPermitido(m, d.rol) || (d.rol === 'admin' && m.codigo === 'usuarios')
            return <Casilla key={m.codigo} marcada={d.modulos.includes(m.codigo)} disabled={fijo} alCambiar={(si) => alternar(m.codigo, si)}>{m.nombre}</Casilla>
          })}
        </div>
      </Seccion>
    </Panel>
  )
}
