import { createContext, useContext } from 'react'
import type { Catalogos } from '../types'

export const CatalogosContext = createContext<Catalogos | null>(null)

export function useCatalogos(): Catalogos {
  const c = useContext(CatalogosContext)
  if (!c) throw new Error('useCatalogos solo se usa dentro de la app con sesión')
  return c
}
