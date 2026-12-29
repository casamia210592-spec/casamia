import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { textoError } from '../../../lib/respuesta'
import { SesionContext } from '../hooks/useSesion'
import { cargarSesion, escucharSesion, salir } from '../services/auth.service'
import type { Sesion } from '../types'

type Resultado = { clave: string; sesion: Sesion | null; error: string }

export function ProveedorSesion({ children }: { children: ReactNode }) {
  // undefined: aún no sabemos si hay alguien con sesión
  const [usuario, setUsuario] = useState<string | null | undefined>(undefined)
  const [intento, setIntento] = useState(0)
  const [resultado, setResultado] = useState<Resultado>({ clave: '', sesion: null, error: '' })
  const clave = `${usuario}:${intento}`

  useEffect(() => escucharSesion(setUsuario), [])

  useEffect(() => {
    if (!usuario) return
    let vigente = true
    cargarSesion(usuario).then(
      (sesion) => {
        if (!vigente) return
        setResultado({ clave, sesion, error: sesion ? '' : 'Tu usuario está desactivado. Habla con la administradora.' })
        if (!sesion) void salir()
      },
      (e) => vigente && setResultado({ clave, sesion: null, error: textoError(e) }),
    )
    return () => { vigente = false }
  }, [usuario, clave])

  const valor = useMemo(() => ({
    sesion: usuario ? resultado.sesion : null,
    cargando: usuario === undefined || (!!usuario && resultado.clave !== clave),
    error: resultado.error,
    reintentar: () => setIntento((n) => n + 1),
  }), [usuario, resultado, clave])

  return <SesionContext value={valor}>{children}</SesionContext>
}
