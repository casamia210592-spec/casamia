import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { Selector } from '../../../components/ui/Selector'
import { aNumero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useGuardarCanje } from '../hooks/usePuntos'
import type { Canje } from '../types'

export function FormularioCanje({ inicial, alCerrar }: { inicial?: Canje; alCerrar: () => void }) {
  const { servicios } = useCatalogos()
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [puntos, setPuntos] = useState(String(inicial?.puntos ?? ''))
  const [servicio, setServicio] = useState(inicial?.servicio_id ?? '')
  const { ejecutar, ocupado } = useGuardarCanje(alCerrar)
  const guardar = (activo: boolean) => ejecutar({ nombre: nombre.trim(), puntos: aNumero(puntos)!, servicio_id: servicio || null, activo }, inicial?.id)

  return (
    <Panel titulo={inicial ? 'Editar canje' : 'Nuevo canje'} alCerrar={alCerrar} pie={
      <>
        {inicial && <Boton variante="peligroSuave" className="md:mr-auto" disabled={ocupado} onClick={() => guardar(false)}>Quitar</Boton>}
        <Boton onClick={() => guardar(true)} disabled={!nombre.trim() || !aNumero(puntos) || ocupado}>Guardar</Boton>
      </>}>
      <Selector etiqueta="Servicio que se regala" valor={servicio} vacio="No es un servicio (producto u otro)" opciones={servicios.map((s) => ({ valor: s.id, texto: s.nombre }))}
        alCambiar={(id) => { setServicio(id); const s = servicios.find((x) => x.id === id); if (s) setNombre(s.nombre) }} />
      <Campo etiqueta="Nombre" value={nombre} alCambiar={setNombre} maxLength={80} />
      <Campo etiqueta="Puntos que cuesta" inputMode="numeric" value={puntos} alCambiar={setPuntos} />
      <p className="text-[13px] text-chocolate-suave">Si eliges un servicio, también se puede pagar con puntos al registrar la atención.</p>
    </Panel>
  )
}
