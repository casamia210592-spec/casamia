import { Boton } from '../../../components/ui/Boton'
import { Dato } from '../../../components/ui/Dato'
import { Icono } from '../../../components/ui/Icono'
import { Nota } from '../../../components/ui/Nota'
import { diaDe, fechaLarga, horaDe } from '../../../lib/fechas'
import { dinero, mayuscula } from '../../../lib/formato'
import type { NegocioPublico, ReservaHecha, ServicioPublico } from '../types'

export function ReservaConfirmada({ hecha, servicio, hora, nombre, negocio, alAgendarOtra }: {
  hecha: ReservaHecha
  servicio: ServicioPublico
  hora: string
  nombre: string
  negocio: NegocioPublico
  alAgendarOtra: () => void
}) {
  const precio = Math.round(servicio.precio * (1 - hecha.descuento_pct / 100))
  return (
    <div className="flex flex-col items-center gap-[18px] pt-6 text-center">
      <span className="flex size-24 items-center justify-center rounded-full bg-salvia text-white"><Icono nombre="listo" className="size-11" /></span>
      <h1 className="font-titulo text-[32px] font-light tracking-wide">te esperamos, {nombre.toLowerCase()}</h1>
      <Nota tono="salvia" className="w-full text-left">
        <Dato nombre="Servicio" fuerte>{servicio.nombre}</Dato>
        <Dato nombre="Cuándo" fuerte>{mayuscula(fechaLarga(diaDe(hora)))}, {horaDe(hora)}</Dato>
        <Dato nombre="Con" fuerte>{hecha.estilista}</Dato>
        <Dato nombre={hecha.descuento_pct ? `Valor con ${hecha.descuento_pct}% de descuento` : 'Valor'} fuerte>{dinero(precio)}</Dato>
        {negocio.direccion && <Dato nombre="Dónde" fuerte>{negocio.direccion}</Dato>}
      </Nota>
      <p className="text-sm text-chocolate-suave">Este tiempo es tuyo. Te escribimos por WhatsApp para recordarte la cita.</p>
      <Boton variante="secundario" onClick={alAgendarOtra}>Agendar otra cita</Boton>
    </div>
  )
}
