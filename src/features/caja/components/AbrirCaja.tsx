import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { aNumero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useAbrirCaja } from '../hooks/useCaja'

export function AbrirCaja({ alCerrar }: { alCerrar: () => void }) {
  const { negocio } = useCatalogos()
  const [base, setBase] = useState(String(negocio.base_caja))
  const { ejecutar, ocupado } = useAbrirCaja(alCerrar)
  return (
    <Panel titulo="Abrir caja" alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={aNumero(base) === null || ocupado} onClick={() => ejecutar(aNumero(base)!)}>Abrir caja</Boton>
      </>}>
      <Campo etiqueta="Base en efectivo (COP)" inputMode="numeric" value={base} alCambiar={setBase} ayuda="El efectivo con el que empiezas el día." />
    </Panel>
  )
}
