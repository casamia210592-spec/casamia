import { useState } from 'react'
import { usePaneles } from '../components/layout/paneles'
import { Boton } from '../components/ui/Boton'
import { Buscador } from '../components/ui/Buscador'
import { Encabezado } from '../components/ui/Encabezado'
import { Estado } from '../components/ui/Estado'
import { FiltrosClientas } from '../features/clientas/components/FiltrosClientas'
import { TablaClientas } from '../features/clientas/components/TablaClientas'
import { useConteos, useListaClientas } from '../features/clientas/hooks/useClientas'
import type { FiltroClientas } from '../features/clientas/types'
import { useRetraso } from '../hooks/useRetraso'
import { plural } from '../lib/formato'

const PAGINA = 30

export default function Clientas() {
  const { abrir } = usePaneles()
  const [filtro, setFiltro] = useState<FiltroClientas>('todas')
  const [q, setQ] = useState('')
  const [limite, setLimite] = useState(PAGINA)
  const lista = useListaClientas(filtro, useRetraso(q), limite)
  const { datos: n } = useConteos()

  return (
    <>
      <Encabezado titulo="Clientas" detalle={n && `${plural(n.todas, 'clienta', 'clientas')} · ${n.vip} VIP · ${n.riesgo + n.perdida} por recuperar`}>
        <Boton icono="nueva" onClick={() => abrir({ tipo: 'formClienta' })}>Nueva clienta</Boton>
      </Encabezado>
      <Buscador valor={q} alCambiar={setQ} etiqueta="Buscar por nombre o celular" />
      <FiltrosClientas valor={filtro} conteos={n} alElegir={(f) => { setFiltro(f); setLimite(PAGINA) }} />
      <Estado consulta={lista}>
        {({ clientas, total }) => (
          <>
            <TablaClientas clientas={clientas} />
            {total > clientas.length && (
              <Boton variante="secundario" className="self-center" disabled={lista.cargando} onClick={() => setLimite((l) => l + PAGINA)}>
                Ver más ({total - clientas.length})
              </Boton>
            )}
          </>
        )}
      </Estado>
    </>
  )
}
