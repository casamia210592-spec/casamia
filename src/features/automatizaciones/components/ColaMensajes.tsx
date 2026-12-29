import { Boton } from '../../../components/ui/Boton'
import { BotonIcono } from '../../../components/ui/BotonIcono'
import { Estado } from '../../../components/ui/Estado'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { useEnviarPendiente, useMarcarFallido, usePendientes, usePrepararMensajes } from '../hooks/useAutomatizaciones'

export function ColaMensajes() {
  const consulta = usePendientes()
  const preparar = usePrepararMensajes()
  const enviar = useEnviarPendiente()
  const fallido = useMarcarFallido()
  return (
    <Tarjeta titulo={`Por enviar${consulta.datos ? ` · ${consulta.datos.total}` : ''}`}
      accion={<Boton chico variante="secundario" disabled={preparar.ocupado} onClick={() => preparar.ejecutar()}>Buscar mensajes de hoy</Boton>}>
      <Estado consulta={consulta}>
        {({ mensajes }) => (
          <ListaSimple filas={mensajes} clave={(m) => m.id} vacio="Todo al día. No hay mensajes por enviar."
            izquierda={(m) => <><span className="font-medium">{m.clienta.nombre}</span><p className="line-clamp-2 text-[13px] text-chocolate-suave">{m.texto.replace('{enlace}', '(enlace)')}</p></>}
            derecha={(m) => (
              <>
                <Boton chico icono="whatsapp" disabled={enviar.ocupado} onClick={() => enviar.ejecutar(m)}>Enviar</Boton>
                <BotonIcono icono="cerrar" etiqueta={`Descartar mensaje de ${m.clienta.nombre}`} disabled={fallido.ocupado} onClick={() => fallido.ejecutar(m.id)} />
              </>
            )} />
        )}
      </Estado>
    </Tarjeta>
  )
}
