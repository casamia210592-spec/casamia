import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Casilla } from '../../../components/ui/Casilla'
import { useFormulario } from '../hooks/useFormulario'
import { useEstadoSesion } from '../hooks/useSesion'
import { ingresar } from '../services/auth.service'
import { MensajeError } from './MensajeError'

export function FormularioIngreso() {
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [recordar, setRecordar] = useState(true)
  const { error: errorSesion, cargando } = useEstadoSesion()
  const { alEnviar, ocupado, error } = useFormulario(() => ingresar(correo, clave, recordar))

  return (
    <form onSubmit={alEnviar} className="flex flex-col gap-[22px]">
      <Campo etiqueta="Correo" type="email" autoComplete="username" required value={correo} alCambiar={setCorreo} />
      <Campo etiqueta="Contraseña" type="password" autoComplete="current-password" required value={clave} alCambiar={setClave} />
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <Casilla marcada={recordar} alCambiar={setRecordar}>Recordarme en este equipo</Casilla>
        <Link to="/recuperar" className="inline-flex min-h-11 items-center text-sm text-salvia-oscuro underline">¿Olvidaste tu contraseña?</Link>
      </div>
      <MensajeError texto={error || (cargando ? '' : errorSesion)} />
      <Boton type="submit" disabled={ocupado || cargando}>{ocupado ? 'Ingresando…' : 'Ingresar'}</Boton>
      <p className="text-center text-[13px] text-chocolate-suave">Tus datos y los de tus clientas se tratan según la Ley 1581 de 2012.</p>
    </form>
  )
}
