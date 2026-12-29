import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Estado } from '../../../components/ui/Estado'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Tabla } from '../../../components/ui/Tabla'
import { fechaCorta } from '../../../lib/fechas'
import { dinero } from '../../../lib/formato'
import { useCompras } from '../hooks/useProveedores'
import { estadoCompra } from '../reglas'
import type { Compra } from '../types'
import { FormularioCompra } from './FormularioCompra'
import { PagarCompra } from './PagarCompra'

const PAGINA = 30
const estado = (c: Compra) => <Etiqueta tono={estadoCompra(c).tono}>{estadoCompra(c).texto}</Etiqueta>

export function ListaCompras() {
  const [limite, setLimite] = useState(PAGINA)
  const consulta = useCompras(limite)
  const [nueva, setNueva] = useState(false)
  const [pagar, setPagar] = useState<Compra | null>(null)
  const accion = (c: Compra) => !c.pagada_en && <Boton chico variante="secundario" aria-label={`Pagar factura ${c.factura}`} onClick={() => setPagar(c)}>Pagar</Boton>
  return (
    <>
      <Boton variante="secundario" icono="mas" className="self-start" onClick={() => setNueva(true)}>Registrar compra</Boton>
      <Estado consulta={consulta}>
        {({ compras, total }) => (
          <>
            <Tabla filas={compras} clave={(c) => c.id} vacio="Aún no hay compras registradas."
              columnas={[
                { titulo: 'Fecha', celda: (c) => fechaCorta(c.fecha) },
                { titulo: 'Proveedor', fuerte: true, celda: (c) => c.proveedor.nombre },
                { titulo: 'Factura', celda: (c) => c.factura },
                { titulo: 'Valor', celda: (c) => dinero(c.valor) },
                { titulo: 'Estado', celda: estado },
                { titulo: 'Acciones', derecha: true, celda: accion },
              ]}
              tarjeta={(c) => (
                <>
                  <Dato nombre={<span className="font-medium text-chocolate">{c.proveedor.nombre}</span>} fuerte>{dinero(c.valor)}</Dato>
                  <div className="flex items-center justify-between gap-2 text-chocolate-suave"><span>{c.factura} · {fechaCorta(c.fecha)}</span>{estado(c)}</div>
                  {accion(c)}
                </>
              )} />
            {total > compras.length && <Boton variante="secundario" className="self-center" onClick={() => setLimite((l) => l + PAGINA)}>Ver más ({total - compras.length})</Boton>}
          </>
        )}
      </Estado>
      {nueva && <FormularioCompra alCerrar={() => setNueva(false)} />}
      {pagar && <PagarCompra compra={pagar} alCerrar={() => setPagar(null)} />}
    </>
  )
}
