import { MESES } from '../../lib/fechas'
import type { Nivel } from '../catalogos/types'

export const textoCumple = (dia: number | null, mes: number | null) => (dia && mes ? `${dia} de ${MESES[mes - 1]}` : null)

export const cuandoCumple = (dias: number | null) => (dias === 0 ? 'hoy' : dias === 1 ? 'mañana' : `en ${dias} días`)

export const tieneAlergia = (a: string | null) => Boolean(a && !/^(no|ninguna?|n\/a)\.?$/i.test(a.trim()))

/** Cuánto lleva del siguiente nivel del año. */
export function progresoNivel(niveles: Nivel[], actual: string | null, totalAnual: number) {
  const i = niveles.findIndex((n) => n.nombre === actual)
  const siguiente = niveles[i + 1]
  return siguiente
    ? { porcentaje: Math.min(100, Math.round((totalAnual / siguiente.minimo_anual) * 100)), falta: siguiente.minimo_anual - totalAnual, siguiente: siguiente.nombre }
    : { porcentaje: 100, falta: 0, siguiente: null }
}
