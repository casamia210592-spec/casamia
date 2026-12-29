import { usePaneles } from '../../../components/layout/paneles'
import { Avatar } from '../../../components/ui/Avatar'
import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { Panel } from '../../../components/ui/Panel'
import { EtiquetaClienta } from '../../clientas/components/EtiquetaClienta'
import { useAtencion } from '../hooks/useAtencion'
import { useCita } from '../hooks/useAgenda'
import { sePuedeRegistrar } from '../reglas'
import type { DetalleCita } from '../types'
import { AccionesCita } from './AccionesCita'
import { AtencionRegistrada } from './AtencionRegistrada'
import { DetallesClienta } from './DetallesClienta'
import { EstadoCita } from './EstadoCita'
import { RegistrarAtencion } from './RegistrarAtencion'
import { ResumenCita } from './ResumenCita'

export function FichaCita({ id }: { id: string }) {
  const { cerrar } = usePaneles()
  const consulta = useCita(id)
  if (!consulta.datos) return <Panel titulo="Ficha de la cita" alCerrar={cerrar}><Estado consulta={consulta}>{() => null}</Estado></Panel>
  return <Ficha cita={consulta.datos} />
}

function Ficha({ cita }: { cita: DetalleCita }) {
  const { abrir, cerrar } = usePaneles()
  const atencion = useAtencion(cita, cerrar)
  const abierta = sePuedeRegistrar(cita)
  return (
    <Panel titulo="Ficha de la cita" alCerrar={cerrar}
      cabecera={
        <div className="flex items-center gap-4">
          <Avatar nombre={cita.clienta.nombre} tamano="grande" tono={cita.clienta.etiqueta === 'vip' ? 'fuerte' : 'claro'} />
          <div className="flex min-w-0 flex-col gap-1.5">
            <h2 className="font-titulo text-[21px] leading-tight tracking-wide">{cita.clienta.nombre}</h2>
            <div className="flex flex-wrap gap-1.5"><EtiquetaClienta codigo={cita.clienta.etiqueta} /><EstadoCita codigo={cita.estado} /></div>
          </div>
        </div>}
      pie={
        <>
          <Boton variante="secundario" onClick={() => abrir({ tipo: 'clienta', id: cita.clienta.id })}>Ver ficha completa</Boton>
          {abierta && <Boton onClick={atencion.registrar} disabled={!atencion.listo || atencion.ocupado}>{atencion.ocupado ? 'Registrando…' : 'Registrar atención'}</Boton>}
        </>}>
      <ResumenCita cita={cita} />
      <DetallesClienta clienta={cita.clienta} />
      {cita.venta && <AtencionRegistrada venta={cita.venta} />}
      {abierta && <AccionesCita cita={cita} />}
      {abierta && <RegistrarAtencion cita={cita} atencion={atencion} />}
    </Panel>
  )
}
