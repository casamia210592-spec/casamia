import { Icono } from './Icono'

export function Buscador({ valor, alCambiar, etiqueta }: { valor: string; alCambiar: (v: string) => void; etiqueta: string }) {
  return (
    <div className="relative w-full">
      <span className="absolute top-3.5 left-3.5 text-chocolate-suave"><Icono nombre="buscar" /></span>
      <input type="search" value={valor} onChange={(e) => alCambiar(e.target.value)} aria-label={etiqueta} placeholder={etiqueta}
        className="h-12 w-full rounded-xl border border-borde bg-white pr-3.5 pl-11 text-base font-light placeholder:text-chocolate-suave/70 focus:outline-2 focus:outline-offset-1 focus:outline-salvia md:text-[15px]" />
    </div>
  )
}
