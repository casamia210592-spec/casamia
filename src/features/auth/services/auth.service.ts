import { CLAVE_RECORDAR, supabase } from '../../../lib/supabase'
import { datosDe } from '../../../lib/respuesta'
import type { Rol, Sesion } from '../types'

const ERRORES: Record<string, string> = {
  invalid_credentials: 'El correo o la contraseña no coinciden.',
  email_not_confirmed: 'Falta confirmar el correo de este usuario.',
  over_request_rate_limit: 'Demasiados intentos. Espera un momento y vuelve a probar.',
  over_email_send_rate_limit: 'Ya enviamos un correo hace poco. Espera unos minutos.',
  same_password: 'La contraseña nueva debe ser diferente a la anterior.',
  weak_password: 'Esa contraseña es muy débil. Usa al menos 8 caracteres.',
}

function revisar(error: { code?: string; message: string } | null) {
  if (!error) return
  if (/fetch/i.test(error.message)) throw new Error('No pudimos conectar. Revisa tu internet e inténtalo de nuevo.')
  throw new Error((error.code && ERRORES[error.code]) || error.message)
}

export async function ingresar(correo: string, clave: string, recordar: boolean): Promise<void> {
  localStorage.setItem(CLAVE_RECORDAR, recordar ? 'si' : 'no')
  const { error } = await supabase.auth.signInWithPassword({ email: correo.trim(), password: clave })
  revisar(error)
  await supabase.rpc('registrar_acceso')
}

export async function salir(): Promise<void> {
  await supabase.auth.signOut({ scope: 'local' })
}

export async function pedirRecuperacion(correo: string): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(correo.trim(), {
    redirectTo: `${window.location.origin}/nueva-clave`,
  })
  revisar(error)
}

export async function cambiarClave(clave: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password: clave })
  revisar(error)
}

/** Avisa quién tiene la sesión abierta (id) cada vez que cambia. */
export function escucharSesion(alCambiar: (id: string | null) => void): () => void {
  const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => alCambiar(sesion?.user.id ?? null))
  return () => data.subscription.unsubscribe()
}

/** Perfil con sus módulos, o null si el usuario está desactivado. */
export async function cargarSesion(id: string): Promise<Sesion | null> {
  const perfil = datosDe(await supabase.from('perfiles')
    .select('id, nombre, correo, rol, activo, estilista_id').eq('id', id).maybeSingle())
  if (!perfil?.activo) return null
  const [permisos, modulos, roles] = await Promise.all([
    supabase.from('perfil_modulos').select('modulo').eq('perfil_id', id).then(datosDe),
    supabase.from('modulos').select('codigo, nombre, ruta, orden, en_barra_movil').order('orden').then(datosDe),
    supabase.from('roles').select('codigo, nombre').then(datosDe),
  ])
  const permitidos = new Set(permisos.map((p) => p.modulo))
  return {
    id: perfil.id,
    nombre: perfil.nombre,
    correo: perfil.correo,
    rol: perfil.rol as Rol,
    rolNombre: roles.find((r) => r.codigo === perfil.rol)?.nombre ?? '',
    estilistaId: perfil.estilista_id,
    modulos: modulos.filter((m) => permitidos.has(m.codigo)),
  }
}
