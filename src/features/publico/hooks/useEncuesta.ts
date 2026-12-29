import { useState } from 'react'
import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import * as servicio from '../services/publico.service'

export const useEncuesta = (token: string) => useConsulta(() => servicio.cargarEncuesta(token), [token])

export function useResponder() {
  const [enviada, setEnviada] = useState<{ resena: string | null } | null>(null)
  const accion = useAccion(servicio.responderEncuesta, { alTerminar: (resena) => setEnviada({ resena }) })
  return { ...accion, enviada }
}
