import { instante, sumarDias } from '../../../lib/fechas'
import { datosDe } from '../../../lib/respuesta'
import { supabase } from '../../../lib/supabase'

/** Dinero que entró en un día (sin bonos ni puntos). RLS limita a la estilista a lo suyo. */
export async function ingresosDelDia(dia: string): Promise<number> {
  const ventas = datosDe(await supabase.from('ventas').select('total').eq('es_ingreso', true)
    .gte('created_at', instante(dia)).lt('created_at', instante(sumarDias(dia, 1))))
  return ventas.reduce((a, v) => a + v.total, 0)
}

export const retoquesPendientes = async () => datosDe(await supabase.rpc('retoques_pendientes'))
