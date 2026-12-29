export type NegocioPublico = {
  nombre: string
  eslogan: string
  direccion: string
  dias_atencion: number[]
  abre_min: number
  cierra_min: number
  dias_agenda_publica: number
  descuento_referida_pct: number
  hoy: string
}
export type ServicioPublico = { id: string; nombre: string; duracion_min: number; precio: number }
export type EstilistaPublica = { id: string; nombre: string; especialidad: string | null }
export type EncuestaPublica = { nombre: string; respondida: boolean }

export type DatosReserva = {
  servicio: string
  /** null: la primera disponible */
  estilista: string | null
  inicio: string
  nombre: string
  celular: string
  codigo: string
  acepta: boolean
}
export type ReservaHecha = { estilista: string; descuento_pct: number }
