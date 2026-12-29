import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { AvisosContext } from './avisos'
import { RefrescoContext } from './refresco'
import { Aviso } from '../components/ui/Aviso'

export function ProveedorDatos({ children }: { children: ReactNode }) {
  const [version, setVersion] = useState(0)
  const [texto, setTexto] = useState('')
  const reloj = useRef<number>(undefined)

  const refresco = useMemo(() => ({ version, refrescar: () => setVersion((v) => v + 1) }), [version])
  const avisar = useCallback((t: string) => {
    window.clearTimeout(reloj.current)
    setTexto(t)
    reloj.current = window.setTimeout(() => setTexto(''), 4000)
  }, [])

  return (
    <RefrescoContext value={refresco}>
      <AvisosContext value={avisar}>
        {children}
        <Aviso texto={texto} />
      </AvisosContext>
    </RefrescoContext>
  )
}
