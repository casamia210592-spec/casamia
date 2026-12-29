import { finDeMes, inicioDeMes, mesAnterior, nombreMes, numeroDia } from '../../lib/fechas'
import type { Quincena } from './types'

const quincena = (mes: string, segunda: boolean): Quincena => {
  const desde = segunda ? `${mes.slice(0, 8)}16` : mes
  const hasta = segunda ? finDeMes(mes) : `${mes.slice(0, 8)}15`
  return { desde, hasta, texto: `${numeroDia(desde)} – ${numeroDia(hasta)} ${nombreMes(mes).slice(0, 3)}` }
}

/** La quincena en curso y la anterior. */
export function quincenas(dia: string): [Quincena, Quincena] {
  const mes = inicioDeMes(dia)
  return numeroDia(dia) > 15 ? [quincena(mes, true), quincena(mes, false)] : [quincena(mes, false), quincena(mesAnterior(dia), true)]
}
