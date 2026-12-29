import type { NombreIcono } from '../ui/Icono'

/** Los módulos vienen de la base; aquí solo se elige su dibujo. */
const ICONOS: Record<string, NombreIcono> = {
  inicio: 'inicio', agenda: 'agenda', clientas: 'clientas', puntos: 'puntos', bonos: 'bonos', auto: 'auto', caja: 'caja',
  ventas: 'ventas', estilistas: 'estilistas', prov: 'prov', servicios: 'servicios', reportes: 'reportes', usuarios: 'usuarios',
}
export const iconoModulo = (codigo: string): NombreIcono => ICONOS[codigo] ?? 'menu'
