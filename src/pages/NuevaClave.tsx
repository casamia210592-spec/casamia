import { FormularioClave } from '../features/auth/components/FormularioClave'
import { MarcoAcceso } from '../features/auth/components/MarcoAcceso'

export default function NuevaClave() {
  return <MarcoAcceso titulo="Contraseña nueva" detalle="Elige una que no uses en otro lado."><FormularioClave /></MarcoAcceso>
}
