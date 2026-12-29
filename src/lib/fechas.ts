/** Todas las fechas de la app se muestran en hora de Colombia (sin horario de verano). */
const ZONA = 'America/Bogota'
const DESFASE = '-05:00'

export const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
export const DIAS_LARGOS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
/** Orden de la semana laboral: lunes primero. */
export const SEMANA = [1, 2, 3, 4, 5, 6, 0]

const fISO = new Intl.DateTimeFormat('en-CA', { timeZone: ZONA })
const fHora = new Intl.DateTimeFormat('en-GB', { timeZone: ZONA, hour: '2-digit', minute: '2-digit' })

/** Día local (AAAA-MM-DD) de un instante. */
export const diaDe = (ts: string | Date) => fISO.format(typeof ts === 'string' ? new Date(ts) : ts)
export const hoy = () => diaDe(new Date())

const utc = (iso: string) => new Date(`${iso}T00:00:00Z`)
export const sumarDias = (iso: string, n: number) => new Date(utc(iso).getTime() + n * 864e5).toISOString().slice(0, 10)
export const diaSemana = (iso: string) => utc(iso).getUTCDay()
export const numeroDia = (iso: string) => Number(iso.slice(8))
export const lunesDe = (iso: string) => sumarDias(iso, -((diaSemana(iso) + 6) % 7))
export const inicioDeMes = (iso: string) => `${iso.slice(0, 8)}01`
export const finDeMes = (iso: string) =>
  new Date(Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)), 0)).toISOString().slice(0, 10)
export const mesAnterior = (iso: string) => inicioDeMes(sumarDias(inicioDeMes(iso), -1))
export const nombreMes = (iso: string) => MESES[Number(iso.slice(5, 7)) - 1]

/** Instante de un día local + minutos desde la medianoche. */
export const instante = (iso: string, minutos = 0) =>
  new Date(new Date(`${iso}T00:00:00${DESFASE}`).getTime() + minutos * 60e3).toISOString()

export function minutosDe(ts: string): number {
  const [h, m] = fHora.format(new Date(ts)).split(':').map(Number)
  return h * 60 + m
}
export function horaDeMinutos(min: number): string {
  const h = Math.floor(min / 60) % 24
  return `${h % 12 || 12}:${String(min % 60).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`
}
export const horaDe = (ts: string) => horaDeMinutos(minutosDe(ts))

const corto = (iso: string) => `${numeroDia(iso)}\u00a0${nombreMes(iso).slice(0, 3)}`
/** "10 dic", y con año si no es el actual. */
export function fechaCorta(iso: string): string {
  return iso.slice(0, 4) === hoy().slice(0, 4) ? corto(iso) : `${corto(iso)}\u00a0${iso.slice(0, 4)}`
}
export const fechaLarga = (iso: string) => `${DIAS_LARGOS[diaSemana(iso)]} ${numeroDia(iso)} de ${nombreMes(iso)}`

export function fechaRelativa(iso: string): string {
  if (iso === hoy()) return 'Hoy'
  if (iso === sumarDias(hoy(), 1)) return 'Mañana'
  if (iso === sumarDias(hoy(), -1)) return 'Ayer'
  return `${DIAS[diaSemana(iso)]} ${corto(iso)}`
}
export const haceDias = (n: number | null) =>
  n === null ? 'Sin visitas' : n === 0 ? 'Hoy' : n === 1 ? 'Ayer' : `Hace ${n} días`
/** Conversión con los campos <input type="time">. */
export const aCampoHora = (min: number) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
export function deCampoHora(t: string): number | null {
  const [h, m] = t.split(':').map(Number)
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null
}
