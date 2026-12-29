import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Seccion } from '../../../components/ui/Seccion'
import { Segmentos } from '../../../components/ui/Segmentos'
import { aNumero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { metodosDinero } from '../../catalogos/reglas'
import { useRegistrarMovimiento } from '../hooks/useCaja'
import type { TipoMovimiento } from '../types'

export function FormularioMovimiento({ alCerrar }: { alCerrar: () => void }) {
  const metodos = metodosDinero(useCatalogos().metodos)
  const [tipo, setTipo] = useState<TipoMovimiento>('ingreso')
  const [concepto, setConcepto] = useState('')
  const [valor, setValor] = useState('')
  const [metodo, setMetodo] = useState(metodos.find((m) => m.es_efectivo)?.codigo ?? null)
  const { ejecutar, ocupado } = useRegistrarMovimiento(alCerrar)
  const n = aNumero(valor)
  return (
    <Panel titulo="Registrar movimiento" alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!concepto.trim() || !n || !metodo || ocupado} onClick={() => ejecutar({ tipo, concepto, metodo: metodo!, valor: n! })}>Guardar</Boton>
      </>}>
      <div><Segmentos etiqueta="Tipo" opciones={[{ valor: 'ingreso', texto: 'Ingreso' }, { valor: 'egreso', texto: 'Egreso' }]} valor={tipo} alElegir={setTipo} /></div>
      <Campo etiqueta="Concepto" placeholder={tipo === 'ingreso' ? 'Ej. Propina compartida' : 'Ej. Pago de domicilio'} value={concepto} alCambiar={setConcepto} maxLength={120} />
      <Campo etiqueta="Valor (COP)" inputMode="numeric" value={valor} alCambiar={setValor} />
      <Seccion titulo="Método"><Pastillas etiqueta="Método" valor={metodo} alElegir={setMetodo} opciones={metodos.map((m) => ({ valor: m.codigo, texto: m.nombre }))} /></Seccion>
    </Panel>
  )
}
