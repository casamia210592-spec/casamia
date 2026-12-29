import { useAccion } from '../../../hooks/useAccion'
import { useConsulta } from '../../../hooks/useConsulta'
import { hoy, inicioDeMes, sumarDias } from '../../../lib/fechas'
import { plural } from '../../../lib/formato'
import { abrirWhatsApp } from '../../../lib/whatsapp'
import type { DetalleCita } from '../types'
import * as servicio from '../services/agenda.service'

export const useCitas = (desde: string, hasta = desde) => useConsulta(() => servicio.listarCitas(desde, hasta), [desde, hasta])
export const useCita = (id: string) => useConsulta(() => servicio.cargarCita(id), [id])
export const useBloqueos = (desde: string, hasta: string) => useConsulta(() => servicio.listarBloqueos(desde, hasta), [desde, hasta])
export const useProximosBloqueos = () => useBloqueos(hoy(), sumarDias(hoy(), 60))
export const useRecordatorios = () => useConsulta(() => servicio.resumenRecordatorios(hoy()), [hoy()])
export const useCitasPorEnlace = () => useConsulta(() => servicio.citasPorEnlace(inicioDeMes(hoy())))

export const useHoras = (sv: string | null, fecha: string, estilista: string | null) =>
  useConsulta(async () => (sv && estilista ? servicio.horasDisponibles(sv, fecha, estilista) : []), [sv, fecha, estilista])

export const useAgendar = (alTerminar: () => void) =>
  useAccion(servicio.agendar, { exito: 'Cita agendada · recordatorio programado', alTerminar })

export const useCambiarEstado = (alTerminar?: () => void) => useAccion(servicio.cambiarEstado, { exito: 'Cita actualizada', alTerminar })

export const useRegistrarAtencion = (alTerminar: () => void) =>
  useAccion(servicio.registrarAtencion, {
    exito: (r) => `Atención registrada${r.puntos ? ` · suma ${plural(r.puntos, 'punto', 'puntos')}` : ''}`, alTerminar,
  })

export const useCrearBloqueo = (alTerminar: () => void) => useAccion(servicio.crearBloqueo, { exito: 'Horario bloqueado', alTerminar })
export const useBorrarBloqueo = () => useAccion(servicio.borrarBloqueo, { exito: 'Horario liberado' })

export const useEnviarRecordatorio = (cita: DetalleCita) =>
  useAccion((m: DetalleCita['mensajes'][number]) => abrirWhatsApp(async () => {
    await servicio.marcarMensaje(m.id, 'enviado')
    return { celular: cita.clienta.celular, texto: m.texto, ruta: m.ruta }
  }), { exito: 'Recordatorio listo en WhatsApp' })
