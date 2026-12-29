import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Encabezado } from '../../../components/ui/Encabezado'
import { Indicador } from '../../../components/ui/Indicador'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Subtitulo } from '../../../components/ui/Subtitulo'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { diaDe, fechaRelativa, horaDe } from '../../../lib/fechas'
import { dinero, dineroCorto } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { totalesCaja } from '../reglas'
import type { EstadoCaja } from '../types'
import { AbrirCaja } from './AbrirCaja'
import { CierreCaja } from './CierreCaja'
import { FormularioMovimiento } from './FormularioMovimiento'
import { RedimirBono } from './RedimirBono'
import { TablaMovimientos } from './TablaMovimientos'
import { UltimosCierres } from './UltimosCierres'

function describir({ caja, ultima }: EstadoCaja): string {
  if (caja) return `Abierta ${fechaRelativa(diaDe(caja.created_at)).toLowerCase()} a las ${horaDe(caja.created_at)} por ${caja.abierta_por}`
  return ultima?.cerrada_en ? `Cerrada ${fechaRelativa(diaDe(ultima.cerrada_en)).toLowerCase()} a las ${horaDe(ultima.cerrada_en)} por ${ultima.cerrada_por}` : 'Abre la caja para empezar a cobrar.'
}

export function VistaCaja({ estado }: { estado: EstadoCaja }) {
  const { metodos } = useCatalogos()
  const [panel, setPanel] = useState<'abrir' | 'cierre' | 'movimiento' | null>(null)
  const { caja, ultima, movimientos } = estado
  const base = ultima?.base ?? 0
  const t = totalesCaja(base, movimientos, metodos)
  const cerrar = () => setPanel(null)
  return (
    <>
      <Encabezado titulo="Caja" detalle={describir(estado)}>
        {caja ? (
          <>
            <Boton variante="secundario" onClick={() => setPanel('movimiento')}>Registrar movimiento</Boton>
            <Boton onClick={() => setPanel('cierre')}>Cerrar caja</Boton>
          </>
        ) : <Boton onClick={() => setPanel('abrir')}>Abrir caja</Boton>}
      </Encabezado>
      <Rejilla tipo="indicadores">
        <Indicador valor={dinero(base)} texto="base inicial" />
        <Indicador valor={dineroCorto(t.ingresos)} texto="ingresos" />
        <Indicador valor={dinero(t.egresos)} texto="egresos" />
        <Indicador valor={dinero(t.esperado)} texto="efectivo esperado" />
      </Rejilla>
      <Rejilla tipo="lateral">
        <div className="flex flex-col gap-3.5">
          <Subtitulo>{caja ? 'Movimientos' : 'Movimientos de la última caja'}</Subtitulo>
          <TablaMovimientos movimientos={movimientos} />
        </div>
        <div className="flex flex-col gap-4">
          <Tarjeta titulo="Por método de pago">
            <div className="flex flex-col gap-3">{t.porMetodo.map((m) => <Dato key={m.codigo} nombre={m.nombre} fuerte>{dinero(m.total)}</Dato>)}</div>
          </Tarjeta>
          {caja && <RedimirBono />}
          <UltimosCierres />
        </div>
      </Rejilla>
      {panel === 'abrir' && <AbrirCaja alCerrar={cerrar} />}
      {panel === 'cierre' && <CierreCaja base={base} totales={t} alCerrar={cerrar} />}
      {panel === 'movimiento' && <FormularioMovimiento alCerrar={cerrar} />}
    </>
  )
}
