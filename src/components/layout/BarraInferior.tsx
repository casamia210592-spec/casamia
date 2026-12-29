import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useSesion } from '../../features/auth/hooks/useSesion'
import { Icono } from '../ui/Icono'
import { HojaMas } from './HojaMas'
import { iconoModulo } from './iconoModulo'

const ITEM = 'group flex min-h-[60px] min-w-[60px] flex-col items-center justify-center gap-1 text-[11px] font-medium'
const DIBUJO = 'flex h-[30px] w-[52px] items-center justify-center rounded-full'

export function BarraInferior() {
  const { modulos } = useSesion()
  const { pathname } = useLocation()
  const [abierta, setAbierta] = useState(false)
  const fijos = modulos.filter((m) => m.en_barra_movil).slice(0, 4)
  const resto = modulos.filter((m) => !fijos.includes(m))
  const enResto = resto.some((m) => m.ruta === pathname)

  return (
    <>
      <nav aria-label="Menú principal"
        className="fixed inset-x-0 bottom-0 z-20 flex h-[76px] items-center justify-around border-t border-linea bg-white px-1.5 md:hidden">
        {fijos.map((m) => (
          <NavLink key={m.codigo} to={m.ruta} end={m.ruta === '/'} className={({ isActive }) => `${ITEM} ${isActive ? 'text-chocolate' : 'text-chocolate-suave'}`}>
            {({ isActive }) => (
              <>
                <span className={`${DIBUJO} ${isActive ? 'bg-salvia-claro text-salvia-oscuro' : ''}`}><Icono nombre={iconoModulo(m.codigo)} /></span>
                {m.nombre}
              </>
            )}
          </NavLink>
        ))}
        <button type="button" onClick={() => setAbierta(true)} aria-haspopup="dialog" className={`${ITEM} ${enResto ? 'text-chocolate' : 'text-chocolate-suave'}`}>
          <span className={`${DIBUJO} ${enResto ? 'bg-salvia-claro text-salvia-oscuro' : ''}`}><Icono nombre="menu" /></span>
          Más
        </button>
      </nav>
      {abierta && <HojaMas modulos={resto} alCerrar={() => setAbierta(false)} />}
    </>
  )
}
