import { useState, type FormEvent } from 'react'
import { textoError } from '../../../lib/respuesta'

/** Envío de los formularios de acceso: el error se muestra junto al formulario, no como aviso. */
export function useFormulario(enviar: () => Promise<void>) {
  const [ocupado, setOcupado] = useState(false)
  const [error, setError] = useState('')
  const alEnviar = async (e: FormEvent) => {
    e.preventDefault()
    setOcupado(true)
    setError('')
    try {
      await enviar()
    } catch (err) {
      setError(textoError(err))
    } finally {
      setOcupado(false)
    }
  }
  return { alEnviar, ocupado, error }
}
