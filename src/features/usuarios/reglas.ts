import type { DatosUsuario, ModuloDisponible } from './types'

export const CLAVE_MINIMA = 8

/** Los módulos de administración solo se le pueden dar a la administradora. */
export const moduloPermitido = (m: ModuloDisponible, rol: string) => rol === 'admin' || !m.solo_admin

export const usuarioCompleto = (d: DatosUsuario, esNuevo: boolean) =>
  Boolean(d.nombre.trim() && /^\S+@\S+\.\S+$/.test(d.correo) && d.modulos.length
    && (d.clave ? d.clave.length >= CLAVE_MINIMA : !esNuevo) && (d.rol !== 'estilista' || d.estilista))
