import { useConsulta } from '../../../hooks/useConsulta'
import { cargarNegocio } from '../services/publico.service'

export const useNegocioPublico = () => useConsulta(cargarNegocio)
