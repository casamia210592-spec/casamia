import { Estado } from '../../../components/ui/Estado'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { useBonosMes } from '../hooks/useReportes'

function Columna({ valor, maximo, color }: { valor: number; maximo: number; color: string }) {
  return (
    <span className="flex h-full w-7 flex-col items-center justify-end gap-1">
      {valor}<span className={`w-full rounded-t-md ${color}`} style={{ height: `${Math.max(1, (valor / maximo) * 82)}%` }} />
    </span>
  )
}

export function BonosPorMes() {
  const consulta = useBonosMes()
  return (
    <Tarjeta titulo="Bonos vendidos y redimidos">
      <Estado consulta={consulta}>
        {(meses) => {
          const maximo = Math.max(1, ...meses.flatMap((m) => [m.vendidos, m.redimidos]))
          return (
            <>
              <ul className="flex h-44 items-end gap-3 text-[13px] text-chocolate-suave">
                {meses.map((m) => (
                  <li key={m.etiqueta} className="flex h-full flex-1 flex-col items-center gap-2">
                    <span className="flex min-h-0 flex-1 items-end gap-1">
                      <Columna valor={m.vendidos} maximo={maximo} color="bg-salvia" /><Columna valor={m.redimidos} maximo={maximo} color="bg-salvia-borde" />
                    </span>
                    {m.etiqueta}
                  </li>
                ))}
              </ul>
              <div className="flex gap-5 text-[13px] text-chocolate-suave">
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-salvia" />Vendidos</span>
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-salvia-borde" />Redimidos</span>
              </div>
            </>
          )
        }}
      </Estado>
    </Tarjeta>
  )
}
