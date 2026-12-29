import { useState } from 'react'
import { AreaTexto } from '../../../components/ui/AreaTexto'
import { Boton } from '../../../components/ui/Boton'
import { Contador } from '../../../components/ui/Contador'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Interruptor } from '../../../components/ui/Interruptor'
import { useGuardarAutomatizacion } from '../hooks/useAutomatizaciones'
import type { Automatizacion } from '../types'

const RESULTADO: Record<string, string> = { encuesta: 'respuestas', recordatorio: 'asistieron' }

export function TarjetaAutomatizacion({ automatizacion: a }: { automatizacion: Automatizacion }) {
  const [mensaje, setMensaje] = useState(a.mensaje)
  const [valor, setValor] = useState(a.valor)
  const { ejecutar, ocupado } = useGuardarAutomatizacion()
  const cambio = mensaje.trim() !== a.mensaje || valor !== a.valor
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-white p-[18px] shadow-tarjeta md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-titulo text-[17px] tracking-wide">{a.nombre}</h2>
          <p className="text-[13px] text-chocolate-suave">{a.descripcion}</p>
        </div>
        <Interruptor etiqueta={`${a.nombre}: activar o desactivar`} activo={a.activa} disabled={ocupado} alCambiar={() => ejecutar(a.id, { activa: !a.activa })} />
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span>{a.texto_antes}</span>
        <Contador etiqueta="valor" valor={valor} minimo={a.codigo === 'retoque' ? 0 : 1} maximo={365} alCambiar={setValor} />
        <span>{a.texto_despues}</span>
      </div>
      <AreaTexto etiqueta="Mensaje" value={mensaje} alCambiar={setMensaje} maxLength={600} />
      <div className="mt-auto flex flex-wrap items-center gap-3">
        <Etiqueta>{a.enviados} enviados este mes</Etiqueta>
        <Etiqueta>{a.resultado} {RESULTADO[a.codigo] ?? 'agendaron'}</Etiqueta>
        {cambio && <Boton chico className="ml-auto" disabled={ocupado || !mensaje.trim()} onClick={() => ejecutar(a.id, { mensaje: mensaje.trim(), valor })}>Guardar cambios</Boton>}
      </div>
    </section>
  )
}
