import { createContext, useContext } from 'react'

export const AvisosContext = createContext<(texto: string) => void>(() => {})
export const useAviso = () => useContext(AvisosContext)
