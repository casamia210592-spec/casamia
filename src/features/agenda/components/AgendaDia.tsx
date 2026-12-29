import { Avatar } from '../../../components/ui/Avatar'
import { hoy, horaDeMinutos, minutosDe } from '../../../lib/fechas'
import { plural, primerNombre } from '../../../lib/formato'
import type { Estilista } from '../../catalogos/types'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { especialidad } from '../../catalogos/reglas'
import { PX_HORA } from '../reglas'
import type { Bloqueo, Cita } from '../types'
import { ColumnaEstilista } from './ColumnaEstilista'

/** Una columna por estilista. En pantallas angostas la agenda se desliza dentro de su tarjeta. */
export function AgendaDia({ dia, estilistas, citas, bloqueos }: { dia: string; estilistas: Estilista[]; citas: Cita[]; bloqueos: Bloqueo[] }) {
  const { negocio, servicios, categorias } = useCatalogos()
  const abre = Math.floor(negocio.abre_min / 60) * 60
  const cierra = Math.ceil(negocio.cierra_min / 60) * 60
  const horas = Array.from({ length: (cierra - abre) / 60 }, (_, i) => abre + i * 60)
  const alto = horas.length * PX_HORA
  const ahora = dia === hoy() ? minutosDe(new Date().toISOString()) : null

  if (!estilistas.length) {
    return <p className="rounded-2xl bg-white p-8 text-center text-sm text-chocolate-suave shadow-tarjeta">Crea la primera estilista en el módulo Estilistas para ver la agenda.</p>
  }
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-tarjeta">
      <div className="grid" style={{ gridTemplateColumns: `64px repeat(${estilistas.length}, minmax(${estilistas.length > 1 ? 160 : 220}px, 1fr))` }}>
        <div className="sticky left-0 z-10 border-b border-linea bg-white" />
        {estilistas.map((e) => (
          <div key={e.id} className="flex h-[84px] items-center gap-2.5 border-b border-l border-linea px-3.5">
            <Avatar nombre={e.nombre} tamano="chico" />
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="text-sm font-medium">{primerNombre(e.nombre)}</span>
              <span className="text-[13px] text-chocolate-suave">{plural(citas.filter((c) => c.estilista.id === e.id).length, 'cita', 'citas')} · {especialidad(e, servicios, categorias)}</span>
            </div>
          </div>
        ))}
        <div className="sticky left-0 z-10 bg-white" style={{ height: alto }} aria-hidden="true">
          {horas.map((h, i) => (
            <span key={h} className="absolute right-2 text-[11.5px] text-chocolate-suave" style={{ top: i * PX_HORA + 4 }}>
              {horaDeMinutos(h).replace(':00', '')}
            </span>
          ))}
        </div>
        {estilistas.map((e) => (
          <ColumnaEstilista key={e.id} alto={alto} abre={abre} cierra={cierra} ahora={ahora}
            citas={citas.filter((c) => c.estilista.id === e.id)} bloqueos={bloqueos.filter((b) => b.estilista_id === e.id)} dia={dia} />
        ))}
      </div>
    </div>
  )
}
