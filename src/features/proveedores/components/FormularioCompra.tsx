import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Selector } from '../../../components/ui/Selector'
import { hoy } from '../../../lib/fechas'
import { aNumero } from '../../../lib/formato'
import { useGuardarCompra, useProveedores } from '../hooks/useProveedores'

export function FormularioCompra({ alCerrar }: { alCerrar: () => void }) {
  const { datos: proveedores = [] } = useProveedores()
  const [proveedor, setProveedor] = useState('')
  const [factura, setFactura] = useState('')
  const [valor, setValor] = useState('')
  const [fecha, setFecha] = useState(hoy())
  const [vence, setVence] = useState('')
  const { ejecutar, ocupado } = useGuardarCompra(alCerrar)
  const listo = proveedor && factura.trim() && aNumero(valor) && fecha
  return (
    <Panel titulo="Registrar compra" alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!listo || ocupado} onClick={() => ejecutar({ proveedor_id: proveedor, factura: factura.trim(), fecha, valor: aNumero(valor)!, vence: vence || null })}>Guardar</Boton>
      </>}>
      <Selector etiqueta="Proveedor" vacio="Elige un proveedor" valor={proveedor} alCambiar={setProveedor} opciones={proveedores.map((p) => ({ valor: p.id, texto: p.nombre }))} />
      <Campo etiqueta="Número de factura" value={factura} alCambiar={setFactura} maxLength={40} />
      <Campo etiqueta="Valor (COP)" inputMode="numeric" value={valor} alCambiar={setValor} />
      <Rejilla tipo="dos">
        <Campo etiqueta="Fecha" type="date" value={fecha} alCambiar={setFecha} />
        <Campo etiqueta="Vence (opcional)" type="date" min={fecha} value={vence} alCambiar={setVence} />
      </Rejilla>
    </Panel>
  )
}
