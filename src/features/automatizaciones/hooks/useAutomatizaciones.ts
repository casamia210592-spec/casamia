import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { hoy, inicioDeMes } from '../../../lib/fechas'
import { plural } from '../../../lib/formato'
import { abrirWhatsApp } from '../../../lib/whatsapp'
import { marcarMensaje } from '../../agenda/services/agenda.service'
import * as servicio from '../services/automatizaciones.service'
import type { MensajePendiente } from '../types'

export const useAutomatizaciones = () => useConsulta(servicio.listarAutomatizaciones)
export const usePendientes = () => useConsulta(servicio.listarPendientes)
export const useRespuestasMes = () => useConsulta(() => servicio.listarRespuestas(inicioDeMes(hoy())))
export const useGuardarAutomatizacion = () => useAccion(servicio.guardarAutomatizacion, { exito: 'Automatización actualizada' })
export const usePrepararMensajes = () =>
  useAccion(servicio.prepararMensajes, { exito: (n) => (n ? `${plural(n, 'mensaje listo', 'mensajes listos')} para enviar` : 'No hay mensajes nuevos por hoy') })

export const useEnviarPendiente = () =>
  useAccion((m: MensajePendiente) => abrirWhatsApp(async () => {
    await marcarMensaje(m.id, 'enviado')
    return { celular: m.clienta.celular, texto: m.texto, ruta: m.ruta }
  }), { exito: 'Mensaje listo en WhatsApp' })
export const useMarcarFallido = () => useAccion((id: string) => marcarMensaje(id, 'fallido'), { exito: 'Marcado como no enviado' })
