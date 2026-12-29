import { Icono, type NombreIcono } from '../../../components/ui/Icono'
import { Nota } from '../../../components/ui/Nota'
import { tieneAlergia } from '../../clientas/reglas'
import type { DetalleCita } from '../types'

export function DetallesClienta({ clienta: c }: { clienta: DetalleCita['clienta'] }) {
  const gustos: [NombreIcono, string | null][] = [['cafe', c.cafe], ['musica', c.musica], ['corazon', c.hobbies]]
  const conDatos = gustos.filter(([, t]) => t)
  return (
    <Nota tono="salvia">
      <h3 className="text-[12.5px] font-medium tracking-wider text-salvia-oscuro uppercase">Para atenderla con detalle</h3>
      {conDatos.map(([icono, texto]) => (
        <p key={icono} className="flex gap-3"><Icono nombre={icono} className="mt-0.5 size-[18px]" />{texto}</p>
      ))}
      {!conDatos.length && <p>Aún no sabemos sus gustos. Pregúntale y complétalos en su ficha.</p>}
      {tieneAlergia(c.alergias) && (
        <p className="flex gap-3 font-medium text-peligro"><Icono nombre="alerta" className="mt-0.5 size-[18px]" />{c.alergias}</p>
      )}
      {c.ultima_nota && <p className="text-[13px] text-chocolate-suave">Última vez: {c.ultima_nota}</p>}
    </Nota>
  )
}
