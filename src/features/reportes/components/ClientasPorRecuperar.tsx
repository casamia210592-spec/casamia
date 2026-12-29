import { usePaneles } from '../../../components/layout/paneles'
import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { ListaSimple } from '../../../components/ui/ListaSimple'
import { Persona } from '../../../components/ui/Persona'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { haceDias } from '../../../lib/fechas'
import { EtiquetaClienta } from '../../clientas/components/EtiquetaClienta'
import { useEscribir, usePorRecuperar } from '../../clientas/hooks/useClientas'

export function ClientasPorRecuperar() {
  const consulta = usePorRecuperar()
  const { ejecutar, ocupado } = useEscribir()
  const { abrir } = usePaneles()
  return (
    <Tarjeta titulo="Clientas en riesgo y perdidas">
      <Estado consulta={consulta}>
        {(lista) => (
          <ListaSimple filas={lista} clave={(c) => c.id} vacio="Todas tus clientas han venido hace poco."
            izquierda={(c) => <Persona chico nombre={c.nombre} detalle={haceDias(c.dias_sin_venir)} alAbrir={() => abrir({ tipo: 'clienta', id: c.id })} />}
            derecha={(c) => (
              <>
                <span className="hidden sm:block"><EtiquetaClienta codigo={c.etiqueta} /></span>
                <Boton chico variante={c.escrita ? 'secundario' : 'primario'} disabled={ocupado} aria-label={`Escribir a ${c.nombre}`} onClick={() => ejecutar(c.id, 'reactivacion')}>
                  {c.escrita ? 'Enviado' : 'Escribir'}
                </Boton>
              </>
            )} />
        )}
      </Estado>
    </Tarjeta>
  )
}
