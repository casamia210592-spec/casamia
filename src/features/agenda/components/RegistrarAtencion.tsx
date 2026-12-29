import { AreaTexto } from '../../../components/ui/AreaTexto'
import { Campo } from '../../../components/ui/Campo'
import { Dato } from '../../../components/ui/Dato'
import { Nota } from '../../../components/ui/Nota'
import { Pastillas } from '../../../components/ui/Pastillas'
import { Seccion } from '../../../components/ui/Seccion'
import { dinero, plural, primerNombre } from '../../../lib/formato'
import { useSesion } from '../../auth/hooks/useSesion'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import type { Atencion } from '../hooks/useAtencion'
import type { DetalleCita } from '../types'

export function RegistrarAtencion({ cita, atencion: a }: { cita: DetalleCita; atencion: Atencion }) {
  const { servicios, estilistas, metodos } = useCatalogos()
  const { esEstilista } = useSesion()
  return (
    <>
      <Seccion titulo="Servicios prestados">
        <Pastillas etiqueta="Servicios prestados" valor={a.elegidos} alElegir={a.alternarServicio}
          opciones={servicios.map((s) => ({ valor: s.id, texto: s.nombre, detalle: dinero(s.precio) }))} />
      </Seccion>
      {!esEstilista && (
        <Seccion titulo="Estilista que atendió">
          <Pastillas etiqueta="Estilista" valor={a.estilista} alElegir={a.setEstilista} opciones={estilistas.map((e) => ({ valor: e.id, texto: primerNombre(e.nombre) }))} />
        </Seccion>
      )}
      <Nota>
        {a.items.map((s) => <Dato key={s.id} nombre={s.nombre}>{dinero(s.precio)}</Dato>)}
        {!a.items.length && <span className="text-[13px] text-chocolate-suave">Selecciona al menos un servicio.</span>}
        {a.descuento > 0 && <Dato nombre={`Descuento de referida (${cita.descuento_pct}%)`}>{dinero(-a.descuento)}</Dato>}
        <Dato nombre="Total" total>{dinero(a.total)}</Dato>
        {a.puntos > 0 && <span className="text-[13px] text-chocolate-suave">Suma {plural(a.puntos, 'punto', 'puntos')} a su saldo</span>}
      </Nota>
      <Seccion titulo="Método de pago">
        <Pastillas etiqueta="Método de pago" valor={a.metodo} alElegir={a.setMetodo} opciones={metodos.map((m) => ({ valor: m.codigo, texto: m.nombre }))} />
        {a.metodo === 'bono' && <Campo etiqueta="Código del bono" placeholder="CM-…" value={a.codigoBono} alCambiar={a.setCodigoBono} autoCapitalize="characters" />}
        {a.metodo === 'puntos' && <p className="text-[13px] text-chocolate-suave">Se descuenta lo que diga el catálogo de canje. Tiene {plural(cita.clienta.puntos, 'punto', 'puntos')}.</p>}
      </Seccion>
      <AreaTexto etiqueta="Notas de la atención" placeholder="Ej. tono del esmalte, forma, productos usados" value={a.nota} alCambiar={a.setNota} maxLength={500} />
    </>
  )
}
