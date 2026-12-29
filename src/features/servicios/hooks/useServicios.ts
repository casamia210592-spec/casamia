import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import * as servicio from '../services/servicios.service'

export const useServicios = () => useConsulta(servicio.listarServicios)
export const useGuardarServicio = (alTerminar: () => void) => useAccion(servicio.guardarServicio, { exito: 'Servicio guardado', alTerminar })
