// Lo único que necesita la llave de servicio: crear usuarios y cambiar su correo o contraseña.
// Los permisos y el rol los sigue validando la base con guardar_usuario().
import { createClient } from 'npm:@supabase/supabase-js@2'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const responder = (estado: number, cuerpo: Record<string, unknown>) =>
  new Response(JSON.stringify(cuerpo), { status: estado, headers: { ...CORS, 'Content-Type': 'application/json' } })

/** Error con un mensaje pensado para mostrarse. */
class ErrorVisible extends Error {
  constructor(mensaje: string, readonly estado = 400) {
    super(mensaje)
  }
}

const ERRORES: Record<string, string> = {
  email_exists: 'Ya hay un usuario con ese correo.',
  weak_password: 'Esa contraseña es muy débil. Usa al menos 8 caracteres.',
  email_address_invalid: 'Ese correo no es válido.',
  validation_failed: 'Revisa el correo y la contraseña.',
}
function revisar(error: { code?: string; message: string } | null) {
  if (error) throw new ErrorVisible((error.code && ERRORES[error.code]) || error.message)
}

const texto = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
function leerCorreo(v: unknown) {
  const correo = texto(v).toLowerCase()
  if (!/^\S+@\S+\.\S+$/.test(correo)) throw new ErrorVisible('Escribe un correo válido.')
  return correo
}
function leerClave(v: unknown) {
  if (typeof v !== 'string' || v.length < 8) throw new ErrorVisible('La contraseña debe tener mínimo 8 caracteres.')
  return v
}

const URL_SUPABASE = Deno.env.get('SUPABASE_URL')!
const sinSesion = { auth: { persistSession: false, autoRefreshToken: false } }

async function atender(peticion: Request): Promise<void> {
  const autorizacion = peticion.headers.get('Authorization') ?? ''
  const quien = createClient(URL_SUPABASE, Deno.env.get('SUPABASE_ANON_KEY')!, {
    ...sinSesion, global: { headers: { Authorization: autorizacion } },
  })
  const { data: { user } } = await quien.auth.getUser(autorizacion.replace(/^Bearer /i, ''))
  if (!user) throw new ErrorVisible('Tu sesión venció. Vuelve a ingresar.', 401)
  const { data: perfil } = await quien.from('perfiles').select('rol, activo').eq('id', user.id).maybeSingle()
  if (!perfil?.activo || perfil.rol !== 'admin') throw new ErrorVisible('Solo la administradora gestiona usuarios.', 403)

  const d = await peticion.json().catch(() => ({})) as Record<string, unknown>
  const admin = createClient(URL_SUPABASE, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, sinSesion)

  if (d.accion === 'credenciales') {
    const cambios: { email?: string; email_confirm?: boolean; password?: string } = {}
    if (d.correo) Object.assign(cambios, { email: leerCorreo(d.correo), email_confirm: true })
    if (d.clave) cambios.password = leerClave(d.clave)
    revisar((await admin.auth.admin.updateUserById(texto(d.id), cambios)).error)
    return
  }
  if (d.accion !== 'crear') throw new ErrorVisible('Acción no reconocida.')

  const nombre = texto(d.nombre)
  if (!nombre) throw new ErrorVisible('Escribe el nombre.')
  const { data, error } = await admin.auth.admin.createUser({
    email: leerCorreo(d.correo), password: leerClave(d.clave), email_confirm: true, user_metadata: { nombre }, app_metadata: { rol: d.rol },
  })
  revisar(error)
  const id = data.user!.id
  // Con la sesión de la administradora, para que la base aplique sus propias reglas
  const guardado = await quien.rpc('guardar_usuario', { p_id: id, p_nombre: nombre, p_rol: d.rol, p_modulos: d.modulos, p_estilista: d.estilista ?? null })
  const activado = guardado.error ? guardado : await quien.rpc('cambiar_estado_usuario', { p_id: id, p_activo: true })
  if (activado.error) {
    await admin.auth.admin.deleteUser(id)
    revisar(activado.error)
  }
}

Deno.serve(async (peticion) => {
  if (peticion.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  if (peticion.method !== 'POST') return responder(405, { error: 'Método no permitido.' })
  try {
    await atender(peticion)
    return responder(200, { ok: true })
  } catch (e) {
    if (e instanceof ErrorVisible) return responder(e.estado, { error: e.message })
    console.error(e)
    return responder(500, { error: 'Algo salió mal. Inténtalo de nuevo.' })
  }
})
