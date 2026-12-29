import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { numero } from '../../../lib/formato'
import { useCanjear, useCanjes } from '../hooks/usePuntos'

export function CanjearPuntos({ clientaId, saldo }: { clientaId: string; saldo: number }) {
  const { datos: canjes = [] } = useCanjes()
  const [confirmar, setConfirmar] = useState<string | null>(null)
  const { ejecutar, ocupado } = useCanjear()
  return (
    <ListaSimple filas={canjes} clave={(c) => c.id} vacio="El catálogo de canje está vacío. Créalo en el módulo Puntos."
      izquierda={(c) => <span>{c.nombre} <span className="text-[13px] text-chocolate-suave">· {numero(c.puntos)} puntos</span></span>}
      derecha={(c) => saldo < c.puntos ? <span className="text-[13px] text-chocolate-suave">Le faltan {numero(c.puntos - saldo)}</span>
        : confirmar === c.id ? (
          <>
            <Boton chico variante="suave" onClick={() => setConfirmar(null)}>No</Boton>
            <Boton chico disabled={ocupado} onClick={() => { setConfirmar(null); void ejecutar(clientaId, c.id) }}>Confirmar</Boton>
          </>
        ) : <Boton chico variante="secundario" onClick={() => setConfirmar(c.id)}>Canjear</Boton>} />
  )
}
