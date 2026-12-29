import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Persona } from '../../../components/ui/Persona'
import { Tabla } from '../../../components/ui/Tabla'
import { usePaneles } from '../../../components/layout/paneles'
import { haceDias } from '../../../lib/fechas'
import { celular, dinero, numero } from '../../../lib/formato'
import type { Clienta } from '../types'
import { EtiquetaClienta } from './EtiquetaClienta'

export function TablaClientas({ clientas }: { clientas: Clienta[] }) {
  const { abrir } = usePaneles()
  const ver = (c: Clienta) => abrir({ tipo: 'clienta', id: c.id })
  const persona = (c: Clienta) => (
    <Persona nombre={c.nombre} detalle={celular(c.celular)} alAbrir={() => ver(c)} tono={c.etiqueta === 'vip' ? 'fuerte' : 'claro'} />
  )
  return (
    <Tabla filas={clientas} clave={(c) => c.id} vacio="No hay clientas con ese filtro."
      columnas={[
        { titulo: 'Clienta', celda: persona },
        { titulo: 'Etiqueta', celda: (c) => <EtiquetaClienta codigo={c.etiqueta} /> },
        { titulo: 'Visitas', celda: (c) => c.visitas },
        { titulo: 'Total gastado', fuerte: true, celda: (c) => dinero(c.total) },
        { titulo: 'Última visita', celda: (c) => haceDias(c.dias_sin_venir) },
        { titulo: 'Puntos', celda: (c) => numero(c.puntos) },
        { titulo: 'Acciones', celda: (c) => <Boton variante="secundario" chico onClick={() => ver(c)}>Ver ficha</Boton> },
      ]}
      tarjeta={(c) => (
        <>
          <div className="flex items-center justify-between gap-2">{persona(c)}<EtiquetaClienta codigo={c.etiqueta} /></div>
          <Dato nombre="Visitas · total" fuerte>{c.visitas} · {dinero(c.total)}</Dato>
          <Dato nombre="Última visita">{haceDias(c.dias_sin_venir)}</Dato>
          <Boton variante="secundario" chico onClick={() => ver(c)}>Ver ficha</Boton>
        </>
      )} />
  )
}
