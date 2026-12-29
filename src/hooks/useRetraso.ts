import { useEffect, useState } from 'react'

/** Espera a que se deje de escribir antes de buscar. */
export function useRetraso<T>(valor: T, ms = 250): T {
  const [v, setV] = useState(valor)
  useEffect(() => {
    const t = window.setTimeout(() => setV(valor), ms)
    return () => window.clearTimeout(t)
  }, [valor, ms])
  return v
}
