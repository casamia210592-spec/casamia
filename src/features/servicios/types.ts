import type { Tables } from '../../types/database'

export type Servicio = Tables<'servicios'>
export type DatosServicio = Omit<Servicio, 'id' | 'created_at'>
