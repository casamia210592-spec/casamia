import { useConsulta } from '../../../hooks/useConsulta'
import { hoy } from '../../../lib/fechas'
import { ingresosDelDia, retoquesPendientes } from '../services/inicio.service'

export const useIngresosHoy = () => useConsulta(() => ingresosDelDia(hoy()), [hoy()])
export const useRetoques = () => useConsulta(retoquesPendientes)
