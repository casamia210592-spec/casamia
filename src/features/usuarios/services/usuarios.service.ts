import { FunctionsHttpError } from '@supabase/supabase-js'
import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'
import type { Rol } from '../../auth/types'
import type { DatosUsuario, Permisos, Usuario } from '../types'

export async function listarUsuarios(): Promise<Usuario[]> {
  const r = datosDe(await supabase.from('perfiles')
    .select('id, nombre, correo, rol, estilista_id, activo, ultimo_acceso, perfil_modulos(modulo)').order('created_at'))
  return r.map(({ perfil_modulos, ...u }) => ({ ...u, rol: u.rol as Rol, modulos: perfil_modulos.map((m) => m.modulo) }))
}

export async function cargarPermisos(): Promise<Permisos> {
  const [roles, porRol, modulos] = await Promise.all([
    supabase.from('roles').select('codigo, nombre').order('orden').then(datosDe),
    supabase.from('rol_modulos').select('rol, modulo').then(datosDe),
    supabase.from('modulos').select('codigo, nombre, solo_admin').order('orden').then(datosDe),
  ])
  return {
    modulos,
    roles: roles.map((r) => ({ codigo: r.codigo as Rol, nombre: r.nombre, modulos: porRol.filter((m) => m.rol === r.codigo).map((m) => m.modulo) })),
  }
}

/** Correo y contraseña viven en Supabase Auth: solo los cambia la función del servidor. */
async function gestionar(cuerpo: Record<string, unknown>): Promise<void> {
  const { error } = await supabase.functions.invoke('gestionar-usuarios', { body: cuerpo })
  if (!error) return
  const detalle = error instanceof FunctionsHttpError ? await (error.context as Response).json().catch(() => null) : null
  throw new Error(detalle?.error ?? 'No pudimos guardar el usuario. Revisa que la función gestionar-usuarios esté publicada.')
}

export const crearUsuario = (d: DatosUsuario) => gestionar({ accion: 'crear', ...d })

export async function editarUsuario(u: Usuario, d: DatosUsuario): Promise<void> {
  const correo = d.correo !== u.correo ? d.correo : undefined
  if (correo || d.clave) await gestionar({ accion: 'credenciales', id: u.id, correo, clave: d.clave || undefined })
  datosDe(await supabase.rpc('guardar_usuario', {
    p_id: u.id, p_nombre: d.nombre, p_rol: d.rol, p_modulos: d.modulos, p_estilista: d.estilista ?? undefined,
  }))
}

export async function cambiarEstado(id: string, activo: boolean): Promise<void> {
  datosDe(await supabase.rpc('cambiar_estado_usuario', { p_id: id, p_activo: activo }))
}
