import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Estado } from '../../../components/ui/Estado'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Selector } from '../../../components/ui/Selector'
import { Tabla } from '../../../components/ui/Tabla'
import { diaDe, fechaCorta } from '../../../lib/fechas'
import { dinero, primerNombre } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useVentas } from '../hooks/useVentas'
import type { FiltroVentas, Venta } from '../types'

const PAGINA = 30
const detalle = (v: Venta) => v.venta_items.map((i) => i.descripcion + (i.cantidad > 1 ? ` x${i.cantidad}` : '')).join(' + ')
const fecha = (v: Venta) => fechaCorta(diaDe(v.created_at))

export function HistorialVentas() {
  const { estilistas, categorias, metodos } = useCatalogos()
  const [filtro, setFiltro] = useState<FiltroVentas>({ rango: 'semana', estilista: '', categoria: '' })
  const [limite, setLimite] = useState(PAGINA)
  const consulta = useVentas(filtro, limite)
  const cambiar = (c: Partial<FiltroVentas>) => { setFiltro((f) => ({ ...f, ...c })); setLimite(PAGINA) }
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Pastillas etiqueta="Periodo" valor={filtro.rango} alElegir={(rango) => cambiar({ rango })}
          opciones={[{ valor: 'hoy', texto: 'Hoy' }, { valor: 'semana', texto: 'Esta semana' }, { valor: 'mes', texto: 'Este mes' }]} />
        <Selector oculta etiqueta="Estilista" vacio="Todas las estilistas" valor={filtro.estilista} alCambiar={(estilista) => cambiar({ estilista })}
          opciones={estilistas.map((e) => ({ valor: e.id, texto: e.nombre }))} />
        <Selector oculta etiqueta="Categoría" vacio="Todos los servicios" valor={filtro.categoria} alCambiar={(categoria) => cambiar({ categoria })}
          opciones={[...categorias.map((c) => ({ valor: c.codigo, texto: c.nombre })), { valor: 'producto', texto: 'Productos' }]} />
      </div>
      <Estado consulta={consulta}>
        {({ ventas, total }) => (
          <>
            <Tabla filas={ventas} clave={(v) => v.id} vacio="No hay ventas con ese filtro."
              columnas={[
                { titulo: 'Fecha', celda: fecha },
                { titulo: 'Clienta', fuerte: true, celda: (v) => v.clienta?.nombre ?? 'Mostrador' },
                { titulo: 'Detalle', celda: detalle },
                { titulo: 'Estilista', celda: (v) => (v.estilista ? primerNombre(v.estilista.nombre) : '—') },
                { titulo: 'Pago', celda: (v) => metodos.find((m) => m.codigo === v.metodo_pago)?.nombre ?? v.metodo_pago },
                { titulo: 'Valor', fuerte: true, derecha: true, celda: (v) => dinero(v.total) },
              ]}
              tarjeta={(v) => (
                <>
                  <Dato nombre={<span className="font-medium text-chocolate">{v.clienta?.nombre ?? 'Mostrador'}</span>} fuerte>{dinero(v.total)}</Dato>
                  <Dato nombre={detalle(v)}><span className="whitespace-nowrap">{fecha(v)}</span></Dato>
                </>
              )} />
            {total > ventas.length && <Boton variante="secundario" className="self-center" onClick={() => setLimite((l) => l + PAGINA)}>Ver más ({total - ventas.length})</Boton>}
          </>
        )}
      </Estado>
    </>
  )
}
