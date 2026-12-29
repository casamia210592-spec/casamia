import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { salir } from '../../features/auth/services/auth.service'
import type { Modulo } from '../../features/auth/types'
import { Icono } from '../ui/Icono'
import { iconoModulo } from './iconoModulo'

const ITEM = 'flex min-h-12 w-full items-center gap-3.5 rounded-[14px] px-3.5 text-left text-base font-normal'

export function HojaMas({ modulos, alCerrar }: { modulos: Modulo[]; alCerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    d?.showModal()
    return () => d?.close()
  }, [])
  return (
    <dialog ref={ref} aria-label="Más opciones" onCancel={alCerrar}
      onClick={(e) => { if (e.target === e.currentTarget) alCerrar() }}
      className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[80dvh] w-full max-w-none rounded-t-3xl bg-white text-chocolate backdrop:bg-chocolate/30">
      <div className="flex flex-col gap-1 px-4 pt-3 pb-6">
        <span aria-hidden="true" className="mb-2.5 h-[5px] w-11 self-center rounded-full bg-borde" />
        {modulos.map((m) => (
          <NavLink key={m.codigo} to={m.ruta} onClick={alCerrar}
            className={({ isActive }) => `${ITEM} ${isActive ? 'bg-salvia font-medium text-white' : 'text-chocolate'}`}>
            <Icono nombre={iconoModulo(m.codigo)} />{m.nombre}
          </NavLink>
        ))}
        <button type="button" onClick={salir} className={`${ITEM} text-chocolate`}><Icono nombre="salir" />Cerrar sesión</button>
      </div>
    </dialog>
  )
}
