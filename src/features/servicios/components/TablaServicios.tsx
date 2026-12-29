import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Tabla } from '../../../components/ui/Tabla'
import { dinero, numero } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { puntosDeServicio } from '../../catalogos/reglas'
import type { Servicio } from '../types'

export function TablaServicios({ servicios, alEditar }: { servicios: Servicio[]; alEditar: (s: Servicio) => void }) {
  const { categorias, negocio } = useCatalogos()
  const categoria = (s: Servicio) => categorias.find((c) => c.codigo === s.categoria)?.nombre ?? s.categoria
  const puntos = (s: Servicio) => numero(Math.round(puntosDeServicio(s, negocio.puntos_por_mil)))
  const nombre = (s: Servicio) => (
    <span className="inline-flex flex-wrap items-center gap-2">{s.nombre}{!s.activo && <Etiqueta tono="alerta">Desactivado</Etiqueta>}</span>
  )
  const editar = (s: Servicio) => <Boton chico variante="secundario" aria-label={`Editar ${s.nombre}`} onClick={() => alEditar(s)}>Editar</Boton>
  return (
    <Tabla filas={servicios} clave={(s) => s.id} vacio="No hay servicios aquí todavía."
      columnas={[
        { titulo: 'Servicio', fuerte: true, celda: nombre },
        { titulo: 'Categoría', celda: (s) => <Etiqueta>{categoria(s)}</Etiqueta> },
        { titulo: 'Duración', celda: (s) => `${s.duracion_min} min` },
        { titulo: 'Precio', fuerte: true, celda: (s) => dinero(s.precio) },
        { titulo: 'Puntos', celda: puntos },
        { titulo: 'Retoque sugerido', celda: (s) => (s.dias_retoque ? `${s.dias_retoque} días` : '—') },
        { titulo: 'Acciones', derecha: true, celda: editar },
      ]}
      tarjeta={(s) => (
        <>
          <Dato nombre={<span className="font-medium text-chocolate">{nombre(s)}</span>} fuerte>{dinero(s.precio)}</Dato>
          <Dato nombre={`${categoria(s)} · ${s.duracion_min} min`}>{puntos(s)} pts{s.dias_retoque ? ` · retoque ${s.dias_retoque} d` : ''}</Dato>
          {editar(s)}
        </>
      )} />
  )
}
