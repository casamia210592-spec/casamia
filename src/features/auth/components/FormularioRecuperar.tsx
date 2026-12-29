import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Nota } from '../../../components/ui/Nota'
import { useFormulario } from '../hooks/useFormulario'
import { pedirRecuperacion } from '../services/auth.service'
import { MensajeError } from './MensajeError'

export function FormularioRecuperar() {
  const [correo, setCorreo] = useState('')
  const [enviado, setEnviado] = useState(false)
  const { alEnviar, ocupado, error } = useFormulario(async () => {
    await pedirRecuperacion(correo)
    setEnviado(true)
  })

  return (
    <form onSubmit={alEnviar} className="flex flex-col gap-[22px]">
      {enviado ? (
        <Nota tono="exito">Si ese correo tiene un usuario, en unos minutos llega el enlace para crear una contraseña nueva.</Nota>
      ) : (
        <>
          <Campo etiqueta="Correo" type="email" autoComplete="username" required value={correo} alCambiar={setCorreo} />
          <MensajeError texto={error} />
          <Boton type="submit" disabled={ocupado}>{ocupado ? 'Enviando…' : 'Enviar enlace'}</Boton>
        </>
      )}
      <Link to="/ingresar" className="inline-flex min-h-11 items-center self-center text-sm text-salvia-oscuro underline">Volver a ingresar</Link>
    </form>
  )
}
