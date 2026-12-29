import { Avatar } from '../../../components/ui/Avatar'
import { Boton } from '../../../components/ui/Boton'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { celular, dineroCorto } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { especialidad, textoHorario } from '../../catalogos/reglas'
import type { Estilista } from '../../catalogos/types'
import type { Desempeno } from '../types'

export function TarjetaEstilista({ estilista: e, desempeno: d, alEditar, alEliminar }: {
  estilista: Estilista
  desempeno?: Desempeno
  alEditar: () => void
  alEliminar: () => void
}) {
  const { servicios, categorias } = useCatalogos()
  const cifras = [
    { valor: d?.servicios ?? '—', texto: 'servicios' },
    { valor: d ? dineroCorto(d.ingresos) : '—', texto: 'generado' },
    { valor: d ? `${d.repiten_pct}%` : '—', texto: 'repiten' },
  ]
  return (
    <section className="flex flex-col items-center gap-3 rounded-2xl bg-white p-[18px] text-center text-sm shadow-tarjeta md:p-6">
      <Avatar nombre={e.nombre} tamano="grande" />
      <div className="flex flex-col gap-0.5">
        <h2 className="font-titulo text-[17px] tracking-wide">{e.nombre}</h2>
        <span className="text-[13px] text-chocolate-suave">{celular(e.celular)}</span>
      </div>
      <span>{especialidad(e, servicios, categorias)}</span>
      <span className="text-[13px] text-chocolate-suave">{textoHorario(e.dias, e.entra_min, e.sale_min)}</span>
      <Etiqueta>Comisión {e.comision_pct}%</Etiqueta>
      <div className="mt-auto grid w-full grid-cols-3 gap-1 border-t border-linea pt-3.5">
        {cifras.map((c) => (
          <div key={c.texto} className="flex min-w-0 flex-col">
            <span className="font-titulo text-lg">{c.valor}</span>
            <span className="text-[13px] text-chocolate-suave">{c.texto}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Boton chico variante="secundario" onClick={alEditar}>Editar</Boton>
        <Boton chico variante="peligroSuave" icono="borrar" onClick={alEliminar}>Eliminar</Boton>
      </div>
    </section>
  )
}
