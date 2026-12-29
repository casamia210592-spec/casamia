import { useMemo, useState, type ReactNode } from 'react'
import { FichaCita } from '../../features/agenda/components/FichaCita'
import { NuevaCita } from '../../features/agenda/components/NuevaCita'
import { FichaClienta } from '../../features/clientas/components/FichaClienta'
import { FormularioClienta } from '../../features/clientas/components/FormularioClienta'
import { PanelesContext, type PanelAbierto } from './paneles'

export function ProveedorPaneles({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<PanelAbierto | null>(null)
  const valor = useMemo(() => ({ abrir: (p: PanelAbierto) => setPanel(p), cerrar: () => setPanel(null) }), [])
  return (
    <PanelesContext value={valor}>
      {children}
      {panel?.tipo === 'cita' && <FichaCita key={panel.id} id={panel.id} />}
      {panel?.tipo === 'clienta' && <FichaClienta key={panel.id} id={panel.id} />}
      {panel?.tipo === 'nuevaCita' && <NuevaCita clientaId={panel.clientaId} />}
      {panel?.tipo === 'formClienta' && <FormularioClienta id={panel.id} paraCita={panel.paraCita} />}
    </PanelesContext>
  )
}
