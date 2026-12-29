import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Casilla } from '../../../components/ui/Casilla'
import { Panel } from '../../../components/ui/Panel'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { aNumero, plural } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useGuardarServicio } from '../hooks/useServicios'
import type { Servicio } from '../types'

const texto = (n: number | null | undefined) => (n == null ? '' : String(n))

export function FormularioServicio({ inicial, alCerrar }: { inicial?: Servicio; alCerrar: () => void }) {
  const { categorias, negocio } = useCatalogos()
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [categoria, setCategoria] = useState<string | null>(inicial?.categoria ?? null)
  const [duracion, setDuracion] = useState(texto(inicial?.duracion_min))
  const [precio, setPrecio] = useState(texto(inicial?.precio))
  const [puntos, setPuntos] = useState(texto(inicial?.puntos))
  const [retoque, setRetoque] = useState(texto(inicial?.dias_retoque))
  const [publico, setPublico] = useState(inicial?.en_agenda_publica ?? true)
  const { ejecutar, ocupado } = useGuardarServicio(alCerrar)
  const min = aNumero(duracion)
  const valor = aNumero(precio)
  const listo = nombre.trim() && categoria && min && min >= 5 && valor !== null
  const guardar = (activo: boolean) => ejecutar({
    nombre: nombre.trim(), categoria: categoria!, duracion_min: min!, precio: valor!, puntos: aNumero(puntos),
    dias_retoque: aNumero(retoque) || null, en_agenda_publica: publico, activo,
  }, inicial?.id)

  return (
    <Panel titulo={inicial ? 'Editar servicio' : 'Nuevo servicio'} alCerrar={alCerrar} pie={
      <>
        {inicial?.activo && <Boton variante="peligroSuave" className="md:mr-auto" disabled={!listo || ocupado} onClick={() => guardar(false)}>Desactivar</Boton>}
        <Boton disabled={!listo || ocupado} onClick={() => guardar(true)}>{inicial && !inicial.activo ? 'Guardar y activar' : 'Guardar servicio'}</Boton>
      </>}>
      <Campo etiqueta="Nombre" value={nombre} alCambiar={setNombre} maxLength={80} />
      <Seccion titulo="Categoría">
        <Pastillas etiqueta="Categoría" valor={categoria} alElegir={setCategoria} opciones={categorias.map((c) => ({ valor: c.codigo, texto: c.nombre }))} />
      </Seccion>
      <Rejilla tipo="dos">
        <Campo etiqueta="Duración (min)" inputMode="numeric" value={duracion} alCambiar={setDuracion} />
        <Campo etiqueta="Precio (COP)" inputMode="numeric" value={precio} alCambiar={setPrecio} />
        <Campo etiqueta="Puntos" inputMode="numeric" value={puntos} alCambiar={setPuntos}
          ayuda={`Vacío: ${plural(negocio.puntos_por_mil, 'punto', 'puntos')} por cada $1.000.`} />
        <Campo etiqueta="Retoque (días)" inputMode="numeric" value={retoque} alCambiar={setRetoque} ayuda="Vacío: sin recordatorio de retoque." />
      </Rejilla>
      <Casilla marcada={publico} alCambiar={setPublico}>Se puede reservar desde el link de agenda</Casilla>
    </Panel>
  )
}
