import { createContext, useContext } from 'react'

/** Cada cambio guardado sube la versión y las consultas en pantalla se vuelven a pedir. */
export const RefrescoContext = createContext<{ version: number; refrescar: () => void }>({
  version: 0,
  refrescar: () => {},
})
export const useRefresco = () => useContext(RefrescoContext)
