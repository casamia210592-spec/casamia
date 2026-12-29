import type { Tables } from '../../types/database'
import type { Rol } from '../auth/types'

export type Usuario = {
  id: string
  nombre: string
  correo: string
  rol: Rol
  estilista_id: string | null
  activo: boolean
  ultimo_acceso: string | null
  modulos: string[]
}
export type DatosUsuario = {
  nombre: string
  correo: string
  /** Vacía al editar: no se cambia. */
  clave: string
  rol: Rol
  modulos: string[]
  estilista: string | null
}
export type RolDisponible = { codigo: Rol; nombre: string; modulos: string[] }
export type ModuloDisponible = Pick<Tables<'modulos'>, 'codigo' | 'nombre' | 'solo_admin'>
export type Permisos = { roles: RolDisponible[]; modulos: ModuloDisponible[] }
