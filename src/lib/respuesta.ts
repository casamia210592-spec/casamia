type ErrorApi = { message: string; code?: string; details?: string | null }

const POR_CODIGO: Record<string, string> = {
  '23503': 'No se puede: hay información que depende de este registro.',
  '23514': 'Revisa los datos: hay un valor que no es válido.',
  '22P02': 'Revisa los datos: hay un valor que no es válido.',
  PGRST301: 'Tu sesión venció. Vuelve a ingresar.',
  PGRST303: 'Tu sesión venció. Vuelve a ingresar.',
}

function mensajeDe(error: ErrorApi): string {
  if (error.code === '23505') {
    return error.message.includes('celular') ? 'Ya hay una clienta con ese celular.' : 'Ya existe un registro igual.'
  }
  if (error.code === '42501' && /row-level|permission denied/.test(error.message)) return 'No tienes permiso para hacer esto.'
  if (/fetch|network/i.test(error.message)) return 'No pudimos conectar. Revisa tu internet e inténtalo de nuevo.'
  return (error.code && POR_CODIGO[error.code]) || error.message
}

/** Devuelve los datos o lanza un Error con un mensaje que se le puede mostrar a la usuaria. */
export function datosDe<T>(r: { data: T; error: ErrorApi | null }): NonNullable<T> {
  if (r.error) throw new Error(mensajeDe(r.error))
  return r.data as NonNullable<T>
}

export function textoError(e: unknown): string {
  return e instanceof Error ? mensajeDe(e) : 'Algo salió mal. Inténtalo de nuevo.'
}
