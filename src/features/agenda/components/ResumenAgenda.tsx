import { BotonIcono } from '../../../components/ui/BotonIcono'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { diaDe, fechaRelativa, horaDe, minutosDe, sumarDias } from '../../../lib/fechas'
import { primerNombre } from '../../../lib/formato'
import { useSesion } from '../../auth/hooks/useSesion'
import { useBorrarBloqueo, useProximosBloqueos, useRecordatorios } from '../hooks/useAgenda'
import type { Bloqueo } from '../types'

function cuando(b: Bloqueo): string {
  const desde = diaDe(b.inicio)
  if (minutosDe(b.inicio) || minutosDe(b.fin)) return `${fechaRelativa(desde)} ${horaDe(b.inicio)} – ${horaDe(b.fin)}`
  const hasta = sumarDias(diaDe(b.fin), -1)
  return desde === hasta ? `${fechaRelativa(desde)} · todo el día` : `${fechaRelativa(desde)} – ${fechaRelativa(hasta)}`
}

export function ResumenAgenda() {
  const { esEstilista } = useSesion()
  const { datos: bloqueos = [] } = useProximosBloqueos()
  const { datos: r } = useRecordatorios()
  const borrar = useBorrarBloqueo()
  const cifras = [[r?.enviados, 'enviados hoy'], [r?.porEnviar, 'por enviar ya'], [r?.manana, 'para mañana'], [r?.fallidos, 'no se pudo enviar']] as const
  return (
    <Rejilla tipo="dos">
      <Tarjeta titulo="Bloqueos programados">
        <ListaSimple filas={bloqueos} clave={(b) => b.id} vacio="No hay bloqueos próximos."
          izquierda={(b) => <span><strong className="font-medium">{primerNombre(b.estilista.nombre)}</strong> · {b.tipo}<br /><span className="text-[13px] text-chocolate-suave">{cuando(b)}</span></span>}
          derecha={(b) => !esEstilista && <BotonIcono icono="borrar" etiqueta={`Quitar bloqueo de ${primerNombre(b.estilista.nombre)}`} disabled={borrar.ocupado} onClick={() => borrar.ejecutar(b.id)} />} />
      </Tarjeta>
      <Tarjeta titulo="Recordatorios por WhatsApp">
        <p className="text-sm text-chocolate-suave">Se preparan solos antes de cada cita. Abre la cita y envíalos con un toque.</p>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cifras.map(([n, texto]) => (
            <div key={texto} className="flex flex-col-reverse justify-end">
              <dt className="text-[13px] text-chocolate-suave">{texto}</dt>
              <dd className={`font-titulo text-[28px] font-light ${texto.startsWith('no') && n ? 'text-peligro' : ''}`}>{n ?? '—'}</dd>
            </div>
          ))}
        </dl>
      </Tarjeta>
    </Rejilla>
  )
}
