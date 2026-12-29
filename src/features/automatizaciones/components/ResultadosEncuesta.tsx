import { Barra } from '../../../components/ui/Barra'
import { Estado } from '../../../components/ui/Estado'
import { Nota } from '../../../components/ui/Nota'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { diaDe, fechaCorta, hoy, nombreMes } from '../../../lib/fechas'
import { numero, plural } from '../../../lib/formato'
import { useRespuestasMes } from '../hooks/useAutomatizaciones'

const TRAMOS = [
  { texto: '5', es: (n: number) => n === 5, tono: 'salvia' },
  { texto: '4', es: (n: number) => n === 4, tono: 'salvia' },
  { texto: '3', es: (n: number) => n === 3, tono: 'alerta' },
  { texto: '1–2', es: (n: number) => n <= 2, tono: 'peligro' },
] as const

export function ResultadosEncuesta() {
  const consulta = useRespuestasMes()
  return (
    <Tarjeta titulo="Resultados de la encuesta">
      <Estado consulta={consulta}>
        {(r) => {
          if (!r.length) return <p className="text-sm text-chocolate-suave">Aún no hay respuestas este mes.</p>
          const alertas = r.filter((x) => x.calificacion <= 3)
          return (
            <Rejilla tipo="dos">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-titulo text-[44px] leading-none font-light">{numero(Math.round((r.reduce((a, x) => a + x.calificacion, 0) / r.length) * 10) / 10)}</span>
                  <span className="text-[13px] text-chocolate-suave">promedio de {plural(r.length, 'respuesta', 'respuestas')} en {nombreMes(hoy())}</span>
                </div>
                {TRAMOS.map((t) => {
                  const pct = Math.round((r.filter((x) => t.es(x.calificacion)).length / r.length) * 100)
                  return (
                    <div key={t.texto} className="flex items-center gap-3 text-[13px]">
                      <span className="w-8">{t.texto}</span><Barra porcentaje={pct} tono={t.tono} /><span className="w-10 text-right">{pct}%</span>
                    </div>
                  )
                })}
              </div>
              <div className="flex flex-col gap-2.5">
                <h3 className="text-[13px] font-medium text-chocolate">Alertas para la administradora</h3>
                {alertas.slice(0, 5).map((a) => (
                  <Nota key={a.id} tono="peligro">
                    <span><strong className="font-medium">{a.clienta.nombre} · {a.calificacion}</strong>{a.comentario && ` · “${a.comentario}”`} · {fechaCorta(diaDe(a.respondida_en))}</span>
                  </Nota>
                ))}
                {!alertas.length && <Nota tono="salvia">Nadie ha calificado 3 o menos este mes.</Nota>}
              </div>
            </Rejilla>
          )
        }}
      </Estado>
    </Tarjeta>
  )
}
