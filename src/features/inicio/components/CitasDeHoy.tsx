import { usePaneles } from '../../../components/layout/paneles'
import { Persona } from '../../../components/ui/Persona'
import { Tabla } from '../../../components/ui/Tabla'
import { horaDe } from '../../../lib/fechas'
import { primerNombre } from '../../../lib/formato'
import { EstadoCita } from '../../agenda/components/EstadoCita'
import { EstadoRecordatorio } from '../../agenda/components/EstadoRecordatorio'
import type { Cita } from '../../agenda/types'
import { EtiquetaClienta } from '../../clientas/components/EtiquetaClienta'

export function CitasDeHoy({ citas }: { citas: Cita[] }) {
  const { abrir } = usePaneles()
  const ver = (c: Cita) => () => abrir({ tipo: 'cita', id: c.id })
  return (
    <Tabla filas={citas} clave={(c) => c.id} vacio="No hay citas para hoy."
      columnas={[
        { titulo: 'Hora', celda: (c) => <><span className="font-medium whitespace-nowrap">{horaDe(c.inicio)}</span><br /><span className="text-[13px] text-chocolate-suave">{c.servicio.duracion_min} min</span></> },
        { titulo: 'Clienta', celda: (c) => <Persona nombre={c.clienta.nombre} alAbrir={ver(c)} detalle={<EtiquetaClienta codigo={c.clienta.etiqueta} />} /> },
        { titulo: 'Servicio', celda: (c) => <>{c.servicio.nombre}<br /><span className="text-[13px] text-chocolate-suave">con {primerNombre(c.estilista.nombre)}</span></> },
        { titulo: 'WhatsApp', celda: (c) => <EstadoRecordatorio cita={c} /> },
        { titulo: 'Estado', celda: (c) => <EstadoCita codigo={c.estado} /> },
      ]}
      tarjeta={(c) => (
        <>
          <div className="flex items-center justify-between gap-2"><span className="text-[15px] font-medium">{horaDe(c.inicio)}</span><EstadoCita codigo={c.estado} /></div>
          <Persona nombre={c.clienta.nombre} alAbrir={ver(c)} detalle={`${c.servicio.nombre} · ${primerNombre(c.estilista.nombre)}`} />
          <EstadoRecordatorio cita={c} />
        </>
      )} />
  )
}
