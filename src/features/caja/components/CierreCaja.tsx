import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Dato } from '../../../components/ui/Dato'
import { Nota } from '../../../components/ui/Nota'
import { Panel } from '../../../components/ui/Panel'
import { aNumero, dinero } from '../../../lib/formato'
import { useCerrarCaja } from '../hooks/useCaja'
import { cuadre, type Totales } from '../reglas'

export function CierreCaja({ base, totales: t, alCerrar }: { base: number; totales: Totales; alCerrar: () => void }) {
  const [texto, setTexto] = useState('')
  const contado = aNumero(texto)
  const c = cuadre(contado, t.esperado)
  const { ejecutar, ocupado } = useCerrarCaja(alCerrar)
  return (
    <Panel titulo="Cierre de caja" alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={contado === null || ocupado} onClick={() => ejecutar(contado!)}>Confirmar cierre</Boton>
      </>}>
      <Nota>
        <Dato nombre="Base inicial">{dinero(base)}</Dato>
        <Dato nombre="Ingresos en efectivo">{dinero(t.ingresosEfectivo)}</Dato>
        <Dato nombre="Egresos en efectivo">{dinero(-t.egresosEfectivo)}</Dato>
        <Dato nombre="Esperado en efectivo" total>{dinero(t.esperado)}</Dato>
      </Nota>
      <Campo etiqueta="Efectivo contado" inputMode="numeric" placeholder="Cuenta billetes y monedas" value={texto} alCambiar={setTexto} />
      <Nota tono={c.tono}>
        <Dato nombre="Diferencia" fuerte>{c.diferencia === null ? '—' : dinero(c.diferencia)}</Dato>
        <span className="text-[13px] text-chocolate-suave">{c.texto}</span>
      </Nota>
      <Nota><span className="text-[13px] text-chocolate-suave">Lo que no es efectivo se revisa contra el extracto: {dinero(t.digital)}.</span></Nota>
    </Panel>
  )
}
