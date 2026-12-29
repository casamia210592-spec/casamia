import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { aCampoHora, deCampoHora, DIAS, SEMANA } from '../../../lib/fechas'
import { aNumero, mayuscula } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useGuardarNegocio } from '../hooks/useUsuarios'

const NUMEROS = [
  { campo: 'intervalo_min', etiqueta: 'Citas cada (min)', minimo: 5, maximo: 240 },
  { campo: 'dias_agenda_publica', etiqueta: 'Días visibles en el link', minimo: 1, maximo: 90 },
  { campo: 'base_caja', etiqueta: 'Base de caja (COP)', minimo: 0 },
  { campo: 'total_vip', etiqueta: 'Total para ser VIP (COP)', minimo: 0 },
  { campo: 'dias_riesgo', etiqueta: 'En riesgo tras (días)', minimo: 1 },
  { campo: 'dias_perdida', etiqueta: 'Perdida tras (días)', minimo: 1 },
  { campo: 'descuento_referida_pct', etiqueta: 'Descuento a la referida (%)', minimo: 0, maximo: 100 },
  { campo: 'bono_referidora', etiqueta: 'Bono a quien refiere (COP)', minimo: 0 },
] as const
type Numerico = (typeof NUMEROS)[number]['campo']

export function DatosNegocio({ alCerrar }: { alCerrar: () => void }) {
  const { negocio: n } = useCatalogos()
  const [textos, setTextos] = useState({ nombre: n.nombre, eslogan: n.eslogan, direccion: n.direccion, url_resena: n.url_resena ?? '' })
  const [dias, setDias] = useState(n.dias_atencion)
  const [abre, setAbre] = useState(aCampoHora(n.abre_min))
  const [cierra, setCierra] = useState(aCampoHora(n.cierra_min))
  const [numeros, setNumeros] = useState(() => Object.fromEntries(NUMEROS.map((x) => [x.campo, String(n[x.campo])])) as Record<Numerico, string>)
  const { ejecutar, ocupado } = useGuardarNegocio(alCerrar)
  const texto = (campo: keyof typeof textos) => ({ value: textos[campo], alCambiar: (v: string) => setTextos((t) => ({ ...t, [campo]: v })) })
  const valores = Object.fromEntries(NUMEROS.map((x) => [x.campo, aNumero(numeros[x.campo])])) as Record<Numerico, number | null>
  const desde = deCampoHora(abre)
  const hasta = deCampoHora(cierra)
  const urlBien = !textos.url_resena || /^https:\/\/\S+$/.test(textos.url_resena)
  const numerosBien = NUMEROS.every((x) => {
    const v = valores[x.campo]
    return v !== null && v >= x.minimo && (!('maximo' in x) || v <= x.maximo)
  })
  const listo = textos.nombre.trim() && dias.length && desde !== null && hasta !== null && hasta > desde && urlBien && numerosBien
    && valores.dias_perdida! > valores.dias_riesgo!

  return (
    <Panel ancho titulo="Datos del negocio" alCerrar={alCerrar} pie={
      <>
        <Boton variante="secundario" onClick={alCerrar}>Cancelar</Boton>
        <Boton disabled={!listo || ocupado} onClick={() => ejecutar(n.id, {
          ...textos, url_resena: textos.url_resena || null, dias_atencion: [...dias].sort(), abre_min: desde!, cierra_min: hasta!, ...(valores as Record<Numerico, number>),
        })}>Guardar</Boton>
      </>}>
      <Campo etiqueta="Nombre" maxLength={80} {...texto('nombre')} />
      <Campo etiqueta="Eslogan" maxLength={120} {...texto('eslogan')} />
      <Campo etiqueta="Dirección" maxLength={160} {...texto('direccion')} />
      <Campo etiqueta="Enlace para reseñas" type="url" placeholder="https://…" ayuda="Se ofrece a quien califica con 5 en la encuesta." {...texto('url_resena')} />
      <Seccion titulo="Días de atención">
        <Pastillas etiqueta="Días" valor={dias} alElegir={(d) => setDias((l) => (l.includes(d) ? l.filter((x) => x !== d) : [...l, d]))}
          opciones={SEMANA.map((d) => ({ valor: d, texto: mayuscula(DIAS[d]) }))} />
      </Seccion>
      <Rejilla tipo="dos">
        <Campo etiqueta="Abre" type="time" value={abre} alCambiar={setAbre} />
        <Campo etiqueta="Cierra" type="time" value={cierra} alCambiar={setCierra} />
        {NUMEROS.map((x) => (
          <Campo key={x.campo} etiqueta={x.etiqueta} inputMode="numeric" value={numeros[x.campo]} alCambiar={(v) => setNumeros((o) => ({ ...o, [x.campo]: v }))} />
        ))}
      </Rejilla>
    </Panel>
  )
}
