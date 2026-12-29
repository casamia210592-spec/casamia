import type { Tables, TablesInsert } from '../../types/database'
import type { Tono } from '../../components/ui/Etiqueta'

type Fila = Tables<'clientas_resumen'>
type Fijos = 'id' | 'nombre' | 'celular' | 'codigo_referido' | 'visitas' | 'total' | 'total_anual' | 'puntos' | 'referidas' | 'visitas_con_favorita' | 'acepta_datos_en'
export type EtiquetaClienta = 'nueva' | 'frecuente' | 'vip' | 'riesgo' | 'perdida'

export type Clienta = Omit<Fila, Fijos | 'etiqueta'> & { [K in Fijos]: NonNullable<Fila[K]> } & { etiqueta: EtiquetaClienta }

export type FiltroClientas = 'todas' | EtiquetaClienta | 'cumple'
export type Conteos = Record<FiltroClientas, number> & { niveles: Record<string, number> }

export type VisitaClienta = {
  id: string
  created_at: string
  total: number
  nota: string | null
  estilista: { nombre: string } | null
  venta_items: { descripcion: string }[]
}
export type BonoClienta = { id: string; codigo: string; valor: number; servicio: string | null; vence: string }

export type DatosClienta = Pick<TablesInsert<'clientas'>,
  'nombre' | 'celular' | 'correo' | 'cumple_dia' | 'cumple_mes' | 'cafe' | 'musica' | 'hobbies' | 'alergias' | 'origen' | 'referida_por'>

export const ETIQUETAS: Record<EtiquetaClienta, { texto: string; tono: Tono }> = {
  nueva: { texto: 'Nueva', tono: 'info' },
  frecuente: { texto: 'Frecuente', tono: 'salvia' },
  vip: { texto: 'VIP', tono: 'fuerte' },
  riesgo: { texto: 'En riesgo', tono: 'alerta' },
  perdida: { texto: 'Perdida', tono: 'peligro' },
}
