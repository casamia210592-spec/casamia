import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/database'

/** Al pegar las llaves en el hosting es fácil dejar comillas o espacios. */
const limpiar = (v: string | undefined) => (v ?? '').trim().replace(/^["']|["']$/g, '')
const url = limpiar(import.meta.env.VITE_SUPABASE_URL)
const clave = limpiar(import.meta.env.VITE_SUPABASE_ANON_KEY)
const urlValida = /^https?:\/\/[^\s/]+/.test(url) && URL.canParse(url)

/** "Recordarme en este equipo": si no se marca, la sesión vive solo en la pestaña. */
export const CLAVE_RECORDAR = 'casamia.recordar'

export const hayConfiguracion = Boolean(urlValida && clave)

export const supabase = createClient<Database>(
  urlValida ? url : 'http://sin-configurar.invalid',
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
