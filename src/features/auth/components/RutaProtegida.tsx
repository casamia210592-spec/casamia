import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Boton } from '../../../components/ui/Boton'
import { Cargando } from '../../../components/ui/Cargando'
import { useEstadoSesion } from '../hooks/useSesion'

/** Deja pasar solo con sesión activa. */
export function RutaProtegida() {
  const { sesion, cargando, error, reintentar } = useEstadoSesion()
  const { pathname } = useLocation()
  if (cargando) return <Cargando pantalla />
  if (sesion) return <Outlet />
  if (error && !error.includes('desactivado')) {
    return (
      <div role="alert" className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
        <p>{error}</p>
        <Boton onClick={reintentar}>Reintentar</Boton>
      </div>
    )
  }
  return <Navigate to="/ingresar" replace state={{ desde: pathname }} />
}
