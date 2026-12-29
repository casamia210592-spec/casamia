import { Logo } from '../../../components/ui/Logo'
import type { DatosTarjeta } from '../imagenBono'
import { textoSobre } from '../reglas'

export function TarjetaBono({ datos: d }: { datos: DatosTarjeta }) {
  return (
    <div className="relative flex min-h-[230px] shrink-0 flex-col gap-3.5 overflow-hidden rounded-[18px] p-[26px]" style={{ backgroundColor: d.color, color: textoSobre(d.color) }}>
      <span aria-hidden="true" className="absolute -top-20 -right-16 size-[220px] rounded-full border border-current opacity-35" />
      <span aria-hidden="true" className="absolute right-10 -bottom-16 size-[120px] rounded-full border border-current opacity-35" />
      <Logo version="logotipo" nombre={d.negocio} className="mb-2 w-32" />
      <span className="relative text-[13px]">Bono de regalo</span>
      <span className="relative font-titulo text-[28px] leading-tight font-light md:text-[34px]">{d.titulo}</span>
      <p className="relative max-w-[360px] text-sm">{d.mensaje}</p>
      <div className="relative mt-auto flex flex-wrap items-center justify-between gap-2 text-[13px]">
        <span>Para {d.para || '—'} · de {d.de || '—'}</span>
        <span className="font-medium tracking-[.12em]">{d.codigo}</span>
      </div>
    </div>
  )
}
