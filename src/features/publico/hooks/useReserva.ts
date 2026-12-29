import { useMemo, useState } from 'react'
import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { useRetraso } from '../../../hooks/useRetraso'
import { diaSemana, sumarDias } from '../../../lib/fechas'
import * as servicio from '../services/publico.service'
import type { EstilistaPublica, NegocioPublico, ReservaHecha, ServicioPublico } from '../types'

export const useServiciosPublicos = () => useConsulta(servicio.listarServicios)
export const useEstilistasPublicas = (id: string) => useConsulta(() => servicio.listarEstilistas(id), [id])
export const useHorasPublicas = (s: string, fecha: string, e: string | null) => useConsulta(() => servicio.listarHoras(s, fecha, e), [s, fecha, e])

/** Solo pregunta cuando ya se escribió un código completo. */
export function useCodigo(codigo: string) {
  const c = useRetraso(codigo.trim(), 400)
  const { datos } = useConsulta(async () => (c.length >= 4 ? servicio.codigoValido(c) : false), [c])
  return Boolean(datos) && c === codigo.trim()
}

export type Paso = 1 | 2 | 3 | 4
/** null: la primera disponible */
export type Eleccion = EstilistaPublica | null | undefined

/** Estado de la reserva de 4 pasos. Cambiar un paso borra lo que dependía de él. */
export function useReserva(negocio: NegocioPublico) {
  const [paso, setPaso] = useState<Paso>(1)
  const [svc, setSvc] = useState<ServicioPublico | null>(null)
  const [est, setEst] = useState<Eleccion>(undefined)
  const primero = useMemo(() => {
    const dias = Array.from({ length: negocio.dias_agenda_publica }, (_, i) => sumarDias(negocio.hoy, i))
    return dias.find((d) => negocio.dias_atencion.includes(diaSemana(d))) ?? negocio.hoy
  }, [negocio])
  const [fecha, setFecha] = useState(primero)
  const [hora, setHora] = useState<string | null>(null)
  const [hecha, setHecha] = useState<ReservaHecha | null>(null)
  const accion = useAccion(servicio.reservar, { alTerminar: setHecha })
  return {
    paso, svc, est, fecha, hora, hecha, ...accion,
    elegirServicio: (s: ServicioPublico) => { setSvc(s); setEst(undefined); setHora(null) },
    elegirEstilista: (e: Eleccion) => { setEst(e); setHora(null) },
    elegirFecha: (f: string) => { setFecha(f); setHora(null) },
    elegirHora: setHora,
    seguir: () => setPaso((p) => Math.min(4, p + 1) as Paso),
    volver: () => setPaso((p) => Math.max(1, p - 1) as Paso),
    otra: () => { setPaso(1); setSvc(null); setEst(undefined); setHora(null); setHecha(null) },
  }
}
export type Reserva = ReturnType<typeof useReserva>
