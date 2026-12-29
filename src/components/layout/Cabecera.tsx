import logo from '../../assets/logo.png'
import { useSesion } from '../../features/auth/hooks/useSesion'
import { fechaLarga, hoy } from '../../lib/fechas'
import { mayuscula } from '../../lib/formato'
import { Avatar } from '../ui/Avatar'

export function Cabecera() {
  const { nombre, rolNombre } = useSesion()
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3.5 border-b border-linea bg-white px-4 md:h-[76px] md:bg-transparent md:px-6 lg:px-10">
      <img src={logo} alt="" className="size-11 rounded-full md:hidden" />
      <span className="text-[13px] text-chocolate-suave">{mayuscula(fechaLarga(hoy()))}</span>
      <div className="flex items-center gap-2.5">
        <Avatar nombre={nombre} tamano="chico" tono="fuerte" />
        <div className="hidden flex-col leading-tight md:flex">
          <span className="text-sm font-medium">{nombre}</span>
          <span className="text-[13px] text-chocolate-suave">{rolNombre}</span>
        </div>
      </div>
    </header>
  )
}
