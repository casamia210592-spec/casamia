import { NavLink } from 'react-router-dom'
import { useSesion } from '../../features/auth/hooks/useSesion'
import { salir } from '../../features/auth/services/auth.service'
import { useCatalogos } from '../../features/catalogos/hooks/useCatalogos'
import { Icono } from '../ui/Icono'
import { Logo } from '../ui/Logo'
import { iconoModulo } from './iconoModulo'

const ITEM = 'flex min-h-11 w-full items-center gap-3.5 rounded-[14px] text-left text-[15px] font-normal transition-colors max-lg:w-14 max-lg:justify-center lg:px-3.5'

/** Tablet: solo íconos. Escritorio: íconos con nombre. En celular se usa la barra inferior. */
export function MenuLateral() {
  const { modulos } = useSesion()
  const { negocio } = useCatalogos()
  return (
    <aside className="sticky top-0 hidden h-dvh w-[88px] shrink-0 flex-col items-center gap-0.5 overflow-y-auto border-r border-linea bg-white px-3 py-5 md:flex lg:w-[248px] lg:items-stretch lg:px-4 lg:py-5">
      <Logo version="monograma" nombre={negocio.nombre} className="mt-1 mb-6 w-9 text-salvia lg:hidden" />
      <Logo version="logotipo" nombre={negocio.nombre} className="mt-4 mb-8 w-44 self-center text-salvia max-lg:hidden" />
      <nav aria-label="Menú principal" className="flex flex-col gap-0.5">
        {modulos.map((m) => (
          <NavLink key={m.codigo} to={m.ruta} end={m.ruta === '/'} title={m.nombre}
            className={({ isActive }) => `${ITEM} ${isActive ? 'bg-salvia font-medium text-white' : 'text-chocolate hover:bg-lino'}`}>
            <Icono nombre={iconoModulo(m.codigo)} className="size-[22px]" />
            <span className="max-lg:sr-only">{m.nombre}</span>
          </NavLink>
        ))}
      </nav>
      <button type="button" onClick={salir} title="Cerrar sesión" className={`${ITEM} mt-auto shrink-0 text-chocolate hover:bg-lino`}>
        <Icono nombre="salir" className="size-[22px]" />
        <span className="max-lg:sr-only">Cerrar sesión</span>
      </button>
    </aside>
  )
}
