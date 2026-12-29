import type { Tables } from '../../types/database'

export type Modulo = Pick<Tables<'modulos'>, 'codigo' | 'nombre' | 'ruta' | 'orden' | 'en_barra_movil'>
export type Rol = 'admin' | 'recepcion' | 'estilista'

export type Sesion = {
  id: string
  nombre: string
  correo: string
  rol: Rol
  rolNombre: string
  estilistaId: string | null
  modulos: Modulo[]
}
