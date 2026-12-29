import { Link } from 'react-router-dom'
import { Boton } from '../../../components/ui/Boton'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Nota } from '../../../components/ui/Nota'
import { Persona } from '../../../components/ui/Persona'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { plural } from '../../../lib/formato'
import { useSesion } from '../../auth/hooks/useSesion'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { useConteos, useCumpleanos, useEscribir } from '../../clientas/hooks/useClientas'
import { cuandoCumple } from '../../clientas/reglas'
import { useRetoques } from '../hooks/useInicio'

export function ParaQueVuelvan() {
  const { negocio } = useCatalogos()
  const { puede } = useSesion()
  const { datos: cumplen = [] } = useCumpleanos()
  const { datos: retoques = [] } = useRetoques()
  const { datos: conteos } = useConteos()
  const { ejecutar, ocupado } = useEscribir()
  const riesgo = conteos?.riesgo ?? 0
  return (
    <Tarjeta titulo="Tenlas presentes">
      <Nota tono="salvia">
        <h3 className="font-medium">Cumpleaños esta semana</h3>
        <ListaSimple filas={cumplen} clave={(c) => c.id} vacio="Nadie cumple años esta semana."
          izquierda={(c) => <Persona nombre={c.nombre} detalle={`Cumple ${cuandoCumple(c.cumple_en_dias)}`} chico tono="blanco" />}
          derecha={(c) => <Boton chico variante="secundario" disabled={ocupado || c.escrita} onClick={() => ejecutar(c.id, 'cumple')}>{c.escrita ? 'Enviado' : 'Saludar'}</Boton>} />
      </Nota>
      <Nota>
        <h3 className="font-medium">Les toca retoque</h3>
        <ListaSimple filas={retoques.slice(0, 5)} clave={(r) => r.clienta_id} vacio="Nadie tiene el retoque pendiente."
          izquierda={(r) => <><span className="font-medium">{r.nombre}</span><br /><span className="text-[13px] text-chocolate-suave">{r.servicio} · hace {r.dias} días</span></>}
          derecha={(r) => <Boton chico variante="secundario" disabled={ocupado} onClick={() => ejecutar(r.clienta_id, 'retoque')}>Escribir</Boton>} />
      </Nota>
      <Nota tono="alerta">
        <h3 className="font-medium">En riesgo de no volver</h3>
        <span className="text-[13px] text-alerta">{riesgo === 1 ? '1 clienta lleva' : `${plural(riesgo, '', 'clientas')} llevan`} más de {negocio.dias_riesgo} días sin venir.</span>
        {riesgo > 0 && puede('reportes') && (
          <Link to="/reportes" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-salvia-borde bg-white px-4 text-center font-medium text-salvia-oscuro hover:bg-salvia-claro">Ver y enviar beneficio</Link>
        )}
      </Nota>
    </Tarjeta>
  )
}
