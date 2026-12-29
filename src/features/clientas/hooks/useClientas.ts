import { useConsulta } from '../../../hooks/useConsulta'
import { useAccion } from '../../../hooks/useAccion'
import { abrirWhatsApp } from '../../../lib/whatsapp'
import { hoy, instante, sumarDias } from '../../../lib/fechas'
import type { DatosClienta, FiltroClientas } from '../types'
import * as servicio from '../services/clientas.service'

export const useListaClientas = (filtro: FiltroClientas, busqueda: string, limite: number) =>
  useConsulta(() => servicio.listarClientas(filtro, busqueda, limite), [filtro, busqueda, limite])
export const useConteos = () => useConsulta(servicio.contarClientas)
export const useClienta = (id: string) => useConsulta(() => servicio.cargarClienta(id), [id])
export const useVisitas = (id: string) => useConsulta(() => servicio.listarVisitas(id), [id])
export const useBonosActivos = (id: string) => useConsulta(() => servicio.listarBonosActivos(id), [id])

export const useGuardarClienta = (id: string | undefined, alTerminar: (id: string) => void) =>
  useAccion((d: DatosClienta) => servicio.guardarClienta(d, id), {
    exito: id ? 'Cambios guardados' : 'Clienta creada · código de referido generado', alTerminar,
  })

/** Lista + a quiénes ya se les escribió en los últimos días. */
const conEscritas = async (listar: () => Promise<Awaited<ReturnType<typeof servicio.listarCumpleanos>>>, tipo: string) => {
  const clientas = await listar()
  const escritas = await servicio.yaEscritas(clientas.map((c) => c.id), tipo, instante(sumarDias(hoy(), -20)))
  return clientas.map((c) => ({ ...c, escrita: escritas.includes(c.id) }))
}
export const useCumpleanos = () => useConsulta(() => conEscritas(servicio.listarCumpleanos, 'cumple'))
export const usePorRecuperar = () => useConsulta(() => conEscritas(servicio.listarPorRecuperar, 'reactivacion'))
export const useReferidoras = () => useConsulta(servicio.listarReferidoras)

export const useEscribir = () =>
  useAccion((id: string, tipo: 'cumple' | 'retoque' | 'reactivacion') => abrirWhatsApp(() => servicio.prepararMensaje(id, tipo)), {
    exito: 'Mensaje listo en WhatsApp',
  })
