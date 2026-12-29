import { Estado } from '../../../components/ui/Estado'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { hoy, mesAnterior, nombreMes } from '../../../lib/fechas'
import { useRetorno } from '../hooks/useReportes'

const VUELTA = 2 * Math.PI * 54

export function TasaRetorno() {
  const consulta = useRetorno()
  return (
    <Tarjeta titulo="Tasa de retorno">
      <Estado consulta={consulta}>
        {({ actual, anterior }) => actual === null ? (
          <p className="text-sm text-chocolate-suave">Se calcula con las clientas que vinieron hace más de 60 días. Aún no hay suficientes visitas.</p>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <svg viewBox="0 0 140 140" role="img" aria-label={`${actual}% de las clientas vuelve`} className="size-40">
              <circle cx="70" cy="70" r="54" fill="none" strokeWidth="12" className="stroke-linea" />
              <circle cx="70" cy="70" r="54" fill="none" strokeWidth="12" strokeLinecap={actual ? 'round' : 'butt'} strokeDasharray={`${(VUELTA * actual) / 100} ${VUELTA}`} transform="rotate(-90 70 70)" className="stroke-salvia" />
              <text x="70" y="72" textAnchor="middle" dominantBaseline="middle" className="fill-chocolate font-titulo text-[32px] font-light">{actual}%</text>
            </svg>
            <span className="text-[13px] text-chocolate-suave">
              de las clientas vuelve en menos de 60 días{anterior !== null && ` (${nombreMes(mesAnterior(hoy()))}: ${anterior}%)`}
            </span>
          </div>
        )}
      </Estado>
    </Tarjeta>
  )
}
