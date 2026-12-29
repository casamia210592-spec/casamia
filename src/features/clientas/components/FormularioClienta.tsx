import { usePaneles } from '../../../components/layout/paneles'
import { Cargando } from '../../../components/ui/Cargando'
import { Panel } from '../../../components/ui/Panel'
import { useClienta, useGuardarClienta } from '../hooks/useClientas'
import type { Clienta } from '../types'
import { CamposClienta } from './CamposClienta'

export function FormularioClienta({ id, paraCita }: { id?: string; paraCita?: boolean }) {
  return id ? <Editar id={id} /> : <Formulario paraCita={paraCita} />
}

function Editar({ id }: { id: string }) {
  const { cerrar } = usePaneles()
  const { datos } = useClienta(id)
  if (!datos) return <Panel titulo="Editar clienta" alCerrar={cerrar} ancho><Cargando /></Panel>
  return <Formulario inicial={datos} />
}

function Formulario({ inicial, paraCita }: { inicial?: Clienta; paraCita?: boolean }) {
  const { abrir, cerrar } = usePaneles()
  const guardar = useGuardarClienta(inicial?.id, (id) =>
    abrir(paraCita ? { tipo: 'nuevaCita', clientaId: id } : { tipo: 'clienta', id }))
  return <CamposClienta inicial={inicial} ocupado={guardar.ocupado} alGuardar={guardar.ejecutar} alCerrar={cerrar} />
}
