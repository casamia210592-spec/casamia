import { useState } from 'react'
import { useReserva } from '../hooks/useReserva'
import type { NegocioPublico } from '../types'
import { MarcoPublico } from './MarcoPublico'
import { PasoDatos } from './PasoDatos'
import { PasoEstilista } from './PasoEstilista'
import { PasoHora } from './PasoHora'
import { PasoServicio } from './PasoServicio'
import { ReservaConfirmada } from './ReservaConfirmada'

export function FlujoReserva({ negocio }: { negocio: NegocioPublico }) {
  const r = useReserva(negocio)
  const [nombre, setNombre] = useState('')
  const { svc, hora, hecha, paso } = r
  return (
    <MarcoPublico titulo="agenda tu cita" detalle={negocio.nombre} alVolver={paso > 1 && !hecha ? r.volver : undefined}>
      {hecha && svc && hora ? <ReservaConfirmada hecha={hecha} servicio={svc} hora={hora} nombre={nombre} negocio={negocio} alAgendarOtra={r.otra} />
        : paso === 4 && svc && hora ? <PasoDatos reserva={r} servicio={svc} hora={hora} negocio={negocio} alNombrar={setNombre} />
          : paso === 3 && svc ? <PasoHora reserva={r} servicio={svc} negocio={negocio} />
            : paso === 2 && svc ? <PasoEstilista reserva={r} servicio={svc} />
              : <PasoServicio reserva={r} />}
    </MarcoPublico>
  )
}
