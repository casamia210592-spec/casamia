import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import type { TablesUpdate } from '../../../types/database'
import { guardarNegocio } from '../../catalogos/services/catalogos.service'
import * as servicio from '../services/usuarios.service'
import type { DatosUsuario, Usuario } from '../types'

export const useUsuarios = () => useConsulta(servicio.listarUsuarios)
export const usePermisos = () => useConsulta(servicio.cargarPermisos)
export const useGuardarUsuario = (inicial: Usuario | undefined, alTerminar: () => void) =>
  useAccion((d: DatosUsuario) => (inicial ? servicio.editarUsuario(inicial, d) : servicio.crearUsuario(d)), {
    exito: inicial ? 'Usuario actualizado' : 'Usuario creado', alTerminar,
  })
export const useCambiarEstado = () => useAccion(servicio.cambiarEstado, { exito: 'Acceso actualizado' })
export const useGuardarNegocio = (alTerminar: () => void) =>
  useAccion((id: string, d: TablesUpdate<'negocio'>) => guardarNegocio(id, d), { exito: 'Datos del negocio guardados', alTerminar })
