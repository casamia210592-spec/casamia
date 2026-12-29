import type { Tables } from '../../types/database'

export type Negocio = Tables<'negocio'>
export type MetodoPago = Tables<'metodos_pago'>
export type Categoria = Tables<'categorias'>
export type Nivel = Tables<'niveles'>
export type Servicio = Tables<'servicios'>
export type Estilista = Tables<'estilistas'> & { servicioIds: string[] }

/** Listas que usan casi todos los módulos. */
export type Catalogos = {
  negocio: Negocio
  metodos: MetodoPago[]
  categorias: Categoria[]
  niveles: Nivel[]
  origenes: string[]
  tiposBloqueo: string[]
  /** Solo activos. */
  servicios: Servicio[]
  estilistas: Estilista[]
}
