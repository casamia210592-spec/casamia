import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Nota } from '../../../components/ui/Nota'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Seccion } from '../../../components/ui/Seccion'
import { dinero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { metodosDinero } from '../../catalogos/reglas'
import { BuscarClienta } from '../../clientas/components/BuscarClienta'
import { useVenderPaquete } from '../hooks/useVentas'
import type { Paquete } from '../types'

export function VenderPaquete({ paquete, alCerrar }: { paquete: Paquete; alCerrar: () => void }) {
  const metodos = metodosDinero(useCatalogos().metodos)
  const [clienta, setClienta] = useState<string | null>(null)
  const [metodo, setMetodo] = useState<string | null>(null)
  const { ejecutar, ocupado } = useVenderPaquete(alCerrar)
  return (
    <Panel titulo={`Vender ${paquete.nombre}`} alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!clienta || !metodo || ocupado} onClick={() => ejecutar(paquete.id, clienta!, metodo!)}>Cobrar {dinero(paquete.precio)}</Boton>
      </>}>
      <Nota>
        <span>{paquete.descripcion}</span>
        <Dato nombre="Vigencia">{paquete.vigencia_dias} días</Dato>
        <Dato nombre="Total" total>{dinero(paquete.precio)}</Dato>
      </Nota>
      <Seccion titulo="Clienta"><BuscarClienta valor={clienta} alElegir={setClienta} /></Seccion>
      <Seccion titulo="Método de pago"><Pastillas etiqueta="Método de pago" valor={metodo} alElegir={setMetodo} opciones={metodos.map((m) => ({ valor: m.codigo, texto: m.nombre }))} /></Seccion>
    </Panel>
  )
}
