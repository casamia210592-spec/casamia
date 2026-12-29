import { useState } from 'react'
import { Encabezado } from '../components/ui/Encabezado'
import { Rejilla } from '../components/ui/Rejilla'
import { Segmentos } from '../components/ui/Segmentos'
import { BonosPorMes } from '../features/reportes/components/BonosPorMes'
import { ClientasPorRecuperar } from '../features/reportes/components/ClientasPorRecuperar'
import { GraficoIngresos } from '../features/reportes/components/GraficoIngresos'
import { Referidoras } from '../features/reportes/components/Referidoras'
import { ServiciosVendidos } from '../features/reportes/components/ServiciosVendidos'
import { TasaRetorno } from '../features/reportes/components/TasaRetorno'
import type { Periodo } from '../features/reportes/types'

export default function Reportes() {
  const [periodo, setPeriodo] = useState<Periodo>('semana')
  return (
    <>
      <Encabezado titulo="Reportes" detalle="Cómo va la sala y a quién hace falta tener presente.">
        <Segmentos etiqueta="Periodo" valor={periodo} alElegir={setPeriodo}
          opciones={[{ valor: 'dia', texto: 'Día' }, { valor: 'semana', texto: 'Semana' }, { valor: 'mes', texto: 'Mes' }]} />
      </Encabezado>
      <Rejilla tipo="lateral"><GraficoIngresos periodo={periodo} /><TasaRetorno /></Rejilla>
      <Rejilla tipo="dos"><ServiciosVendidos /><BonosPorMes /></Rejilla>
      <Rejilla tipo="dos"><ClientasPorRecuperar /><Referidoras /></Rejilla>
    </>
  )
}
