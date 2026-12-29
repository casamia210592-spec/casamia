import { useState } from 'react'
import { Dato } from '../../../components/ui/Dato'
import { Estado } from '../../../components/ui/Estado'
import { Segmentos } from '../../../components/ui/Segmentos'
import { Subtitulo } from '../../../components/ui/Subtitulo'
import { Tabla } from '../../../components/ui/Tabla'
import { hoy } from '../../../lib/fechas'
import { dinero } from '../../../lib/formato'
import { useLiquidacion } from '../hooks/useEstilistas'
import { quincenas } from '../reglas'

export function Liquidacion() {
  const opciones = quincenas(hoy())
  const [cual, setCual] = useState<'actual' | 'anterior'>('actual')
  const consulta = useLiquidacion(opciones[cual === 'actual' ? 0 : 1])
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Subtitulo>Liquidación de comisiones</Subtitulo>
        <Segmentos etiqueta="Quincena" valor={cual} alElegir={setCual} opciones={[{ valor: 'actual', texto: opciones[0].texto }, { valor: 'anterior', texto: opciones[1].texto }]} />
      </div>
      <Estado consulta={consulta}>
        {(filas) => (
          <Tabla filas={filas} clave={(f) => f.estilista_id} vacio="Aún no hay estilistas."
            columnas={[
              { titulo: 'Estilista', fuerte: true, celda: (f) => f.nombre },
              { titulo: 'Servicios', celda: (f) => f.servicios },
              { titulo: 'Ingresos generados', celda: (f) => dinero(f.ingresos) },
              { titulo: 'A pagar', fuerte: true, derecha: true, celda: (f) => dinero(f.a_pagar) },
            ]}
            tarjeta={(f) => (
              <>
                <Dato nombre={<span className="font-medium text-chocolate">{f.nombre}</span>} fuerte>{dinero(f.a_pagar)}</Dato>
                <Dato nombre={`${f.servicios} servicios`}>{dinero(f.ingresos)}</Dato>
              </>
            )}
            pie={<div className="rounded-2xl bg-white px-[18px] py-3.5 shadow-tarjeta"><Dato nombre="Total a pagar" fuerte>{dinero(filas.reduce((a, f) => a + f.a_pagar, 0))}</Dato></div>} />
        )}
      </Estado>
    </>
  )
}
