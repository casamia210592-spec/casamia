import { useState } from 'react'
import { Boton } from '../components/ui/Boton'
import { Encabezado } from '../components/ui/Encabezado'
import { Estado } from '../components/ui/Estado'
import { Pastillas } from '../components/ui/Pastillas'
import { useCatalogos } from '../features/catalogos/hooks/useCatalogos'
import { FormularioServicio } from '../features/servicios/components/FormularioServicio'
import { TablaServicios } from '../features/servicios/components/TablaServicios'
import { useServicios } from '../features/servicios/hooks/useServicios'
import type { Servicio } from '../features/servicios/types'

export default function Servicios() {
  const { categorias } = useCatalogos()
  const consulta = useServicios()
  const [filtro, setFiltro] = useState('todos')
  const [editar, setEditar] = useState<Servicio | 'nuevo' | null>(null)
  return (
    <>
      <Encabezado titulo="Servicios" detalle="Catálogo con duración, precio, puntos y días para el retoque.">
        <Boton icono="mas" onClick={() => setEditar('nuevo')}>Nuevo servicio</Boton>
      </Encabezado>
      <Pastillas etiqueta="Categoría" valor={filtro} alElegir={setFiltro}
        opciones={[{ valor: 'todos', texto: 'Todos' }, ...categorias.map((c) => ({ valor: c.codigo, texto: c.nombre }))]} />
      <Estado consulta={consulta}>
        {(servicios) => <TablaServicios servicios={servicios.filter((s) => filtro === 'todos' || s.categoria === filtro)} alEditar={setEditar} />}
      </Estado>
      {editar && <FormularioServicio inicial={editar === 'nuevo' ? undefined : editar} alCerrar={() => setEditar(null)} />}
    </>
  )
}
