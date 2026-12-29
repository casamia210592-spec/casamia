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
import { usePagarCompra } from '../hooks/useProveedores'
import type { Compra } from '../types'

export function PagarCompra({ compra, alCerrar }: { compra: Compra; alCerrar: () => void }) {
  const metodos = metodosDinero(useCatalogos().metodos)
  const [metodo, setMetodo] = useState<string | null>(null)
  const { ejecutar, ocupado } = usePagarCompra(alCerrar)
  return (
    <Panel titulo="Pagar factura" alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!metodo || ocupado} onClick={() => ejecutar(compra.id, metodo!)}>Marcar como pagada</Boton>
      </>}>
      <Nota>
        <Dato nombre="Proveedor">{compra.proveedor.nombre}</Dato>
        <Dato nombre="Factura">{compra.factura}</Dato>
        <Dato nombre="Valor" total>{dinero(compra.valor)}</Dato>
      </Nota>
      <Seccion titulo="Método de pago"><Pastillas etiqueta="Método de pago" valor={metodo} alElegir={setMetodo} opciones={metodos.map((m) => ({ valor: m.codigo, texto: m.nombre }))} /></Seccion>
      <p className="text-[13px] text-chocolate-suave">Si la caja está abierta, el pago queda registrado como egreso.</p>
    </Panel>
  )
}
