import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Interruptor } from '../../../components/ui/Interruptor'
import { Persona } from '../../../components/ui/Persona'
import { Tabla } from '../../../components/ui/Tabla'
import { diaDe, fechaRelativa, horaDe } from '../../../lib/fechas'
import { useSesion } from '../../auth/hooks/useSesion'
import { useCambiarEstado } from '../hooks/useUsuarios'
import type { RolDisponible, Usuario } from '../types'

const acceso = (u: Usuario) => (u.ultimo_acceso ? `${fechaRelativa(diaDe(u.ultimo_acceso))}, ${horaDe(u.ultimo_acceso)}` : 'Aún no entra')

export function TablaUsuarios({ usuarios, roles, alEditar }: { usuarios: Usuario[]; roles: RolDisponible[]; alEditar: (u: Usuario) => void }) {
  const { id } = useSesion()
  const { ejecutar, ocupado } = useCambiarEstado()
  const rol = (u: Usuario) => <Etiqueta>{roles.find((r) => r.codigo === u.rol)?.nombre ?? u.rol}</Etiqueta>
  const activo = (u: Usuario) => (
    <Interruptor etiqueta={`Acceso de ${u.nombre}`} activo={u.activo} disabled={ocupado || u.id === id} alCambiar={() => ejecutar(u.id, !u.activo)} />
  )
  const editar = (u: Usuario) => <Boton chico variante="secundario" aria-label={`Editar a ${u.nombre}`} onClick={() => alEditar(u)}>Editar</Boton>
  return (
    <Tabla filas={usuarios} clave={(u) => u.id} vacio="Aún no hay usuarios."
      columnas={[
        { titulo: 'Usuario', celda: (u) => <Persona chico nombre={u.nombre} detalle={u.correo} /> },
        { titulo: 'Rol', celda: rol },
        { titulo: 'Último acceso', celda: acceso },
        { titulo: 'Activo', celda: activo },
        { titulo: 'Acciones', derecha: true, celda: editar },
      ]}
      tarjeta={(u) => (
        <>
          <div className="flex items-center justify-between gap-3">
            <Persona chico nombre={u.nombre} detalle={<span className="break-all">{u.correo}</span>} />{activo(u)}
          </div>
          <Dato nombre={rol(u)}>{acceso(u)}</Dato>
          {editar(u)}
        </>
      )} />
  )
}
