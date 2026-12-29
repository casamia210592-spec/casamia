import { Estado } from '../../../components/ui/Estado'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Persona } from '../../../components/ui/Persona'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { plural } from '../../../lib/formato'
import { useReferidoras } from '../../clientas/hooks/useClientas'

export function Referidoras() {
  const consulta = useReferidoras()
  return (
    <Tarjeta titulo="Referidos · quién trae más clientas">
      <Estado consulta={consulta}>
        {(lista) => (
          <ListaSimple filas={lista} clave={(c) => c.id} vacio="Aún nadie ha traído clientas con su código."
            izquierda={(c) => <Persona chico nombre={c.nombre} />} derecha={(c) => <Etiqueta>{plural(c.referidas, 'nueva', 'nuevas')}</Etiqueta>} />
        )}
      </Estado>
    </Tarjeta>
  )
}
