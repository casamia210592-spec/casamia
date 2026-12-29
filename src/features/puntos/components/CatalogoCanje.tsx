import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { numero } from '../../../lib/formato'
import { useCanjes } from '../hooks/usePuntos'
import type { Canje } from '../types'
import { FormularioCanje } from './FormularioCanje'

export function CatalogoCanje() {
  const consulta = useCanjes()
  const [editar, setEditar] = useState<Canje | 'nuevo' | null>(null)
  return (
    <Tarjeta titulo="Catálogo de canje" accion={<Boton chico variante="secundario" icono="mas" onClick={() => setEditar('nuevo')}>Agregar</Boton>}>
      <Estado consulta={consulta}>
        {(canjes) => (
          <ListaSimple filas={canjes} clave={(c) => c.id} vacio="Agrega lo que las clientas pueden reclamar con sus puntos."
            izquierda={(c) => c.nombre}
            derecha={(c) => <><Etiqueta>{numero(c.puntos)} puntos</Etiqueta><Boton chico variante="suave" onClick={() => setEditar(c)}>Editar</Boton></>} />
        )}
      </Estado>
      {editar && <FormularioCanje inicial={editar === 'nuevo' ? undefined : editar} alCerrar={() => setEditar(null)} />}
    </Tarjeta>
  )
}
