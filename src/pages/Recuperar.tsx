import { FormularioRecuperar } from '../features/auth/components/FormularioRecuperar'
import { MarcoAcceso } from '../features/auth/components/MarcoAcceso'

export default function Recuperar() {
  return <MarcoAcceso titulo="Recuperar acceso" detalle="Te enviamos un enlace para crear una contraseña nueva."><FormularioRecuperar /></MarcoAcceso>
}
