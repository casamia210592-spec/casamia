import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/database'

const url = import.meta.env.VITE_SUPABASE_URL
const clave = import.meta.env.VITE_SUPABASE_ANON_KEY

/** "Recordarme en este equipo": si no se marca, la sesión vive solo en la pestaña. */
export const CLAVE_RECORDAR = 'casamia.recordar'

export const hayConfiguracion = Boolean(url && clave)

export const supabase = createClient<Database>(
  url || 'http://sin-configurar.invalid',
  clave || 'sin-configurar',
  { auth: { storage: almacenDeSesion() } },
)

function almacenDeSesion() {
  const actual = () => (localStorage.getItem(CLAVE_RECORDAR) === 'no' ? sessionStorage : localStorage)
  return {
    getItem: (k: string) => actual().getItem(k),
    setItem: (k: string, v: string) => actual().setItem(k, v),
    removeItem: (k: string) => {
      localStorage.removeItem(k)
      sessionStorage.removeItem(k)
    },
  }
}
