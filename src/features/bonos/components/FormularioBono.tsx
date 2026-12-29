import { useState } from 'react'
import { AreaTexto } from '../../../components/ui/AreaTexto'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { Segmentos } from '../../../components/ui/Segmentos'
import { aNumero, dinero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { metodosDinero } from '../../catalogos/reglas'
import { useVenderBono } from '../hooks/useBonos'
import { VALORES_SUGERIDOS, VENCIMIENTOS } from '../reglas'
import type { Plantilla } from '../types'
import { TarjetaBono } from './TarjetaBono'

export function FormularioBono({ plantilla, alCerrar, alVender }: { plantilla: Plantilla; alCerrar: () => void; alVender: (codigo: string) => void }) {
  const { servicios, metodos, negocio } = useCatalogos()
  const [tipo, setTipo] = useState<'valor' | 'servicio'>('valor')
  const [valor, setValor] = useState('')
  const [servicioId, setServicioId] = useState<string | null>(null)
  const [compra, setCompra] = useState('')
  const [para, setPara] = useState('')
  const [meses, setMeses] = useState(6)
  const [mensaje, setMensaje] = useState(plantilla.mensaje)
  const [metodo, setMetodo] = useState<string | null>(null)
  const { ejecutar, ocupado } = useVenderBono(alVender)
  const servicio = servicios.find((s) => s.id === servicioId)
  const total = tipo === 'valor' ? aNumero(valor) : (servicio?.precio ?? null)
  const listo = total && compra.trim() && para.trim() && metodo

  return (
    <Panel titulo="Crear bono de regalo" alCerrar={alCerrar} ancho pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!listo || ocupado} onClick={() => ejecutar({
          tipo, valor: tipo === 'valor' ? total : null, servicio: tipo === 'servicio' ? servicioId : null, compra, para, meses, mensaje, color: plantilla.color, metodo: metodo!,
        })}>{ocupado ? 'Vendiendo…' : `Vender bono${total ? ` · ${dinero(total)}` : ''}`}</Boton>
      </>}>
      <TarjetaBono datos={{ titulo: tipo === 'valor' ? dinero(total ?? 0) : (servicio?.nombre.toLowerCase() ?? 'elige el servicio'), mensaje, para, de: compra, codigo: 'CM-••••••', vence: '', color: plantilla.color, negocio: negocio.nombre }} />
      <Seccion titulo="Tipo de bono">
        <Segmentos etiqueta="Tipo" opciones={[{ valor: 'valor', texto: 'Por valor' }, { valor: 'servicio', texto: 'Por servicio' }]} valor={tipo} alElegir={setTipo} />
        {tipo === 'valor' ? (
          <>
            <Pastillas etiqueta="Valor" valor={aNumero(valor)} alElegir={(v) => setValor(String(v))} opciones={VALORES_SUGERIDOS.map((v) => ({ valor: v, texto: dinero(v) }))} />
            <Campo etiqueta="Otro valor (COP)" inputMode="numeric" value={valor} alCambiar={setValor} />
          </>
        ) : <Pastillas etiqueta="Servicio" valor={servicioId} alElegir={setServicioId} opciones={servicios.map((s) => ({ valor: s.id, texto: s.nombre, detalle: dinero(s.precio) }))} />}
      </Seccion>
      <Rejilla tipo="dos">
        <Campo etiqueta="Quién lo compra" value={compra} alCambiar={setCompra} maxLength={80} />
        <Campo etiqueta="Para quién" value={para} alCambiar={setPara} maxLength={80} />
      </Rejilla>
      <Seccion titulo="Vencimiento">
        <Pastillas etiqueta="Vencimiento" valor={meses} alElegir={setMeses} opciones={VENCIMIENTOS.map((n) => ({ valor: n, texto: `${n} meses` }))} />
      </Seccion>
      <AreaTexto etiqueta="Mensaje" value={mensaje} alCambiar={setMensaje} maxLength={220} />
      <Seccion titulo="Método de pago">
        <Pastillas etiqueta="Método de pago" valor={metodo} alElegir={setMetodo} opciones={metodosDinero(metodos).map((m) => ({ valor: m.codigo, texto: m.nombre }))} />
      </Seccion>
    </Panel>
  )
}
