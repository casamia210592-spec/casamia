import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Cargando } from '../../../components/ui/Cargando'
import { Nota } from '../../../components/ui/Nota'
import { useFormulario } from '../hooks/useFormulario'
import { useEstadoSesion } from '../hooks/useSesion'
import { cambiarClave } from '../services/auth.service'
import { MensajeError } from './MensajeError'

export function FormularioClave() {
  const [clave, setClave] = useState('')
  const [otra, setOtra] = useState('')
  const irA = useNavigate()
  const { sesion, cargando } = useEstadoSesion()
  const { alEnviar, ocupado, error } = useFormulario(async () => {
    if (clave !== otra) throw new Error('Las dos contraseñas no son iguales.')
    await cambiarClave(clave)
    irA('/', { replace: true })
  })

  if (cargando) return <Cargando />
  if (!sesion) {
    return (
      <>
        <Nota tono="alerta">El enlace venció o ya se usó. Pide uno nuevo.</Nota>
        <Link to="/recuperar" className="inline-flex min-h-11 items-center text-sm text-salvia-oscuro underline">Pedir otro enlace</Link>
      </>
    )
  }
  return (
    <form onSubmit={alEnviar} className="flex flex-col gap-[22px]">
      <Campo etiqueta="Contraseña nueva" type="password" autoComplete="new-password" required minLength={8} value={clave} alCambiar={setClave} ayuda="Mínimo 8 caracteres." />
      <Campo etiqueta="Repite la contraseña" type="password" autoComplete="new-password" required value={otra} alCambiar={setOtra} />
      <MensajeError texto={error} />
      <Boton type="submit" disabled={ocupado}>{ocupado ? 'Guardando…' : 'Guardar contraseña'}</Boton>
    </form>
  )
}
