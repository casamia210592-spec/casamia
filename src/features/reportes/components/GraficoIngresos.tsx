import { Estado } from '../../../components/ui/Estado'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { dinero, dineroCorto } from '../../../lib/formato'
import { useIngresos } from '../hooks/useReportes'
import type { Periodo } from '../types'

const corto = (n: number) => (n >= 1_000_000 ? dineroCorto(n) : n ? `$${Math.round(n / 1000)}k` : '—')

export function GraficoIngresos({ periodo }: { periodo: Periodo }) {
  const consulta = useIngresos(periodo)
  const datos = consulta.datos ?? []
  const maximo = Math.max(1, ...datos.map((d) => d.total))
  return (
    <Tarjeta titulo="Ingresos" accion={consulta.datos && <span className="font-titulo text-[28px] font-light">{dinero(datos.reduce((a, d) => a + d.total, 0))}</span>}>
      <Estado consulta={consulta}>
        {(tramos) => (
          <ul className="flex h-56 items-end gap-2 md:gap-4">
            {tramos.map((t) => (
              <li key={t.etiqueta} title={`${t.etiqueta}: ${dinero(t.total)}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5 text-center text-[11px] text-chocolate-suave md:text-[13px]">
                <span className="whitespace-nowrap">{corto(t.total)}</span>
                <span className="w-full max-w-14 rounded-t-lg bg-salvia" style={{ height: `${Math.max(1, (t.total / maximo) * 74)}%` }} />
                <span className="h-8 leading-4">{t.etiqueta}</span>
              </li>
            ))}
          </ul>
        )}
      </Estado>
    </Tarjeta>
  )
}
