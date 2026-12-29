import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Casilla } from '../../../components/ui/Casilla'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { Selector } from '../../../components/ui/Selector'
import { MESES } from '../../../lib/fechas'
import { aNumero, celular, mayuscula, soloDigitos } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import type { Clienta, DatosClienta } from '../types'
import { BuscarClienta } from './BuscarClienta'

export function CamposClienta({ inicial, ocupado, alGuardar, alCerrar }: {
  inicial?: Clienta
  ocupado: boolean
  alGuardar: (d: DatosClienta) => void
  alCerrar: () => void
}) {
  const { origenes, negocio } = useCatalogos()
  const [f, setF] = useState({
    nombre: inicial?.nombre ?? '', celular: inicial ? celular(inicial.celular) : '', correo: inicial?.correo ?? '',
    dia: String(inicial?.cumple_dia ?? ''), mes: String(inicial?.cumple_mes ?? ''),
    cafe: inicial?.cafe ?? '', musica: inicial?.musica ?? '', hobbies: inicial?.hobbies ?? '', alergias: inicial?.alergias ?? '',
  })
  const [origen, setOrigen] = useState(inicial?.origen ?? null)
  const [referida, setReferida] = useState(inicial?.referida_por ?? null)
  const [acepta, setAcepta] = useState(Boolean(inicial))
  const pon = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }))
  const o = (v: string) => v.trim() || null
  const dia = aNumero(f.dia)
  const cumpleOk = f.mes ? dia !== null && dia >= 1 && dia <= 31 : !f.dia
  const listo = f.nombre.trim() && soloDigitos(f.celular).length >= 10 && cumpleOk && acepta

  const guardar = () => alGuardar({
    nombre: f.nombre.trim(), celular: soloDigitos(f.celular), correo: o(f.correo), cumple_dia: dia, cumple_mes: f.mes ? Number(f.mes) : null,
    cafe: o(f.cafe), musica: o(f.musica), hobbies: o(f.hobbies), alergias: o(f.alergias), origen, referida_por: referida,
  })

  return (
    <Panel titulo={inicial ? 'Editar clienta' : 'Nueva clienta'} alCerrar={alCerrar} ancho pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton onClick={guardar} disabled={!listo || ocupado}>{ocupado ? 'Guardando…' : 'Guardar clienta'}</Boton>
      </>}>
      <Seccion titulo="Datos básicos">
        <Campo etiqueta="Nombre completo" value={f.nombre} alCambiar={pon('nombre')} maxLength={120} autoComplete="off" />
        <Rejilla tipo="dos">
          <Campo etiqueta="Celular" type="tel" inputMode="tel" placeholder="3XX XXX XXXX" value={f.celular} alCambiar={pon('celular')} autoComplete="off" />
          <Campo etiqueta="Correo (opcional)" type="email" value={f.correo} alCambiar={pon('correo')} autoComplete="off" />
          <Campo etiqueta="Cumpleaños (día)" inputMode="numeric" maxLength={2} value={f.dia} alCambiar={pon('dia')} />
          <Selector etiqueta="Cumpleaños (mes)" valor={f.mes} alCambiar={pon('mes')} vacio="Elige el mes"
            opciones={MESES.map((m, i) => ({ valor: String(i + 1), texto: mayuscula(m) }))} />
        </Rejilla>
      </Seccion>
      <Seccion titulo="Perfil personal">
        <Rejilla tipo="dos">
          <Campo etiqueta="¿Toma café? ¿Cómo?" value={f.cafe} alCambiar={pon('cafe')} />
          <Campo etiqueta="Música preferida" value={f.musica} alCambiar={pon('musica')} />
          <Campo etiqueta="Hobbies" value={f.hobbies} alCambiar={pon('hobbies')} />
          <Campo etiqueta="Alergias o sensibilidades" value={f.alergias} alCambiar={pon('alergias')} />
        </Rejilla>
      </Seccion>
      <Seccion titulo="¿Cómo nos conoció?">
        <Pastillas etiqueta="Origen" opciones={origenes.map((x) => ({ valor: x, texto: x }))} valor={origen} alElegir={setOrigen} />
      </Seccion>
      {!inicial && (
        <Seccion titulo="¿Quién la refirió? (opcional)">
          <BuscarClienta valor={referida} alElegir={setReferida} />
        </Seccion>
      )}
      {!inicial && (
        <Casilla marcada={acepta} alCambiar={setAcepta} className="rounded-[14px] bg-crema p-4">
          <strong className="font-medium">La clienta autoriza el tratamiento de sus datos personales</strong> conforme a la Ley 1581 de 2012 y la política
          de privacidad de {negocio.nombre}, para gestionar citas y enviar recordatorios y beneficios. Obligatorio.
        </Casilla>
      )}
    </Panel>
  )
}
