import { useState } from 'react'
import { usePaneles } from '../components/layout/paneles'
import { Boton } from '../components/ui/Boton'
import { Encabezado } from '../components/ui/Encabezado'
import { Segmentos } from '../components/ui/Segmentos'
import { EnlacePublico } from '../features/agenda/components/EnlacePublico'
import { FormularioBloqueo } from '../features/agenda/components/FormularioBloqueo'
import { LeyendaAgenda } from '../features/agenda/components/LeyendaAgenda'
import { NavegadorFecha } from '../features/agenda/components/NavegadorFecha'
import { ResumenAgenda } from '../features/agenda/components/ResumenAgenda'
import { VistaAgenda } from '../features/agenda/components/VistaAgenda'
import { useSesion } from '../features/auth/hooks/useSesion'
import { fechaLarga, hoy, lunesDe, sumarDias } from '../lib/fechas'

export default function Agenda() {
  const { abrir } = usePaneles()
  const { esEstilista } = useSesion()
  const [vista, setVista] = useState<'dia' | 'semana'>('dia')
  const [dia, setDia] = useState(hoy())
  const [panel, setPanel] = useState<'bloqueo' | 'enlace' | null>(null)
  const lunes = lunesDe(dia)

  return (
    <>
      <Encabezado titulo="Agenda" detalle={vista === 'dia' ? fechaLarga(dia) : `Semana del ${fechaLarga(lunes)} al ${fechaLarga(sumarDias(lunes, 6))}`}>
        {!esEstilista && (
          <>
            <Boton variante="secundario" icono="bloqueo" onClick={() => setPanel('bloqueo')}>Bloquear horario</Boton>
            <Boton variante="secundario" icono="enlace" onClick={() => setPanel('enlace')}>Link para clientas</Boton>
            <Boton icono="mas" onClick={() => abrir({ tipo: 'nuevaCita' })}>Nueva cita</Boton>
          </>
        )}
      </Encabezado>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <NavegadorFecha dia={dia} paso={vista === 'dia' ? 1 : 7} alCambiar={setDia} />
        <Segmentos etiqueta="Vista" opciones={[{ valor: 'dia', texto: 'Día' }, { valor: 'semana', texto: 'Semana' }]} valor={vista} alElegir={setVista} />
      </div>
      <LeyendaAgenda />
      <VistaAgenda vista={vista} dia={dia} alVerDia={(d) => { setDia(d); setVista('dia') }} />
      <ResumenAgenda />
      {panel === 'bloqueo' && <FormularioBloqueo dia={dia} alCerrar={() => setPanel(null)} />}
      {panel === 'enlace' && <EnlacePublico alCerrar={() => setPanel(null)} />}
    </>
  )
}
