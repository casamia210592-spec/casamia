import { Navigate, useLocation } from 'react-router-dom'
import { FormularioIngreso } from '../features/auth/components/FormularioIngreso'
import { MarcoAcceso } from '../features/auth/components/MarcoAcceso'
import { useEstadoSesion } from '../features/auth/hooks/useSesion'

export default function Ingresar() {
  const { sesion } = useEstadoSesion()
  const { state } = useLocation()
  if (sesion) return <Navigate to={(state as { desde?: string } | null)?.desde ?? '/'} replace />
  return <MarcoAcceso titulo="Bienvenida" detalle="Ingresa con tu correo para empezar el día."><FormularioIngreso /></MarcoAcceso>
}
