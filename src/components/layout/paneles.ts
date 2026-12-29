import { createContext, useContext } from 'react'

/** Fichas que se pueden abrir desde cualquier módulo. */
export type PanelAbierto =
  | { tipo: 'cita'; id: string }
  | { tipo: 'clienta'; id: string }
  | { tipo: 'nuevaCita'; clientaId?: string }
  | { tipo: 'formClienta'; id?: string; paraCita?: boolean }

export const PanelesContext = createContext<{ abrir: (p: PanelAbierto) => void; cerrar: () => void }>({
  abrir: () => {},
  cerrar: () => {},
})
export const usePaneles = () => useContext(PanelesContext)
