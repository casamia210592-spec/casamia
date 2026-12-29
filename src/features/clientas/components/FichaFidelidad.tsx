import { Barra } from '../../../components/ui/Barra'
import { Boton } from '../../../components/ui/Boton'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Nota } from '../../../components/ui/Nota'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { useAviso } from '../../../hooks/avisos'
import { fechaCorta } from '../../../lib/fechas'
import { dinero, numero, plural } from '../../../lib/formato'
import { useSesion } from '../../auth/hooks/useSesion'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { CanjearPuntos } from '../../puntos/components/CanjearPuntos'
import { useBonosActivos } from '../hooks/useClientas'
import { progresoNivel } from '../reglas'
import type { Clienta } from '../types'

export function FichaFidelidad({ clienta: c }: { clienta: Clienta }) {
  const { niveles } = useCatalogos()
  const { esEstilista } = useSesion()
  const avisar = useAviso()
  const { datos: bonos = [] } = useBonosActivos(c.id)
  const nivel = progresoNivel(niveles, c.nivel, c.total_anual)
  const copiar = () => navigator.clipboard.writeText(c.codigo_referido).then(
    () => avisar(`Código ${c.codigo_referido} copiado`), () => avisar('No pudimos copiar el código'))

  return (
    <>
      <Rejilla tipo="dos">
        <Nota tono="salvia" className="gap-1!">
          <span className="text-[13px] text-salvia-oscuro">Saldo de puntos</span>
          <span className="font-titulo text-[32px] leading-none font-light">{numero(c.puntos)}</span>
        </Nota>
        <Nota>
          <span className="text-[13px] text-chocolate-suave">Nivel {c.nivel}</span>
          <Barra porcentaje={nivel.porcentaje} />
          <span className="text-[13px] text-chocolate-suave">{nivel.siguiente ? `Le faltan ${dinero(nivel.falta)} para ${nivel.siguiente}` : 'Nivel máximo del año'}</span>
        </Nota>
      </Rejilla>
      {!esEstilista && <Seccion titulo="Canjear puntos"><CanjearPuntos clientaId={c.id} saldo={c.puntos} /></Seccion>}
      <Seccion titulo="Bonos activos">
        <ListaSimple filas={bonos} clave={(b) => b.id} vacio="Sin bonos activos."
          izquierda={(b) => <span><strong className="font-medium">{b.codigo}</strong> · {b.servicio ?? dinero(b.valor)}</span>}
          derecha={(b) => <span className="text-[13px] text-chocolate-suave">vence {fechaCorta(b.vence)}</span>} />
      </Seccion>
      <Seccion titulo="Código de referido">
        <div className="flex items-center justify-between">
          <span className="font-titulo text-[26px] font-light tracking-widest">{c.codigo_referido}</span>
          <Boton variante="secundario" chico onClick={copiar}>Copiar</Boton>
        </div>
        <span className="text-[13px] text-chocolate-suave">Ha traído {plural(c.referidas, 'clienta nueva', 'clientas nuevas')}.</span>
      </Seccion>
    </>
  )
}
