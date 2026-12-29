import { Dato } from '../../../components/ui/Dato'
import { Nota } from '../../../components/ui/Nota'
import { Rejilla } from '../../../components/ui/Rejilla'
import { Seccion } from '../../../components/ui/Seccion'
import { diaDe, fechaCorta } from '../../../lib/fechas'
import { celular } from '../../../lib/formato'
import { useCatalogos } from '../../catalogos/hooks/useCatalogos'
import { nombreEstilista, nombreServicio } from '../../catalogos/reglas'
import { textoCumple, tieneAlergia } from '../reglas'
import type { Clienta } from '../types'

export function FichaPerfil({ clienta: c }: { clienta: Clienta }) {
  const catalogos = useCatalogos()
  const favorita = nombreEstilista(catalogos, c.estilista_favorita_id)
  const personal: [string, string | null][] = [
    ['Café', c.cafe], ['Música', c.musica], ['Hobbies', c.hobbies], ['Alergias o sensibilidades', c.alergias], ['Cómo nos conoció', c.origen],
  ]
  return (
    <>
      <Seccion titulo="Datos básicos">
        <Dato nombre="Celular">{celular(c.celular)}</Dato>
        <Dato nombre="Correo">{c.correo ?? '—'}</Dato>
        <Dato nombre="Cumpleaños">{textoCumple(c.cumple_dia, c.cumple_mes) ?? '—'}</Dato>
        <Dato nombre="Servicio favorito" fuerte>{nombreServicio(catalogos, c.servicio_favorito_id) ?? '—'}</Dato>
        <Dato nombre="Estilista favorita" fuerte>{favorita ? `${favorita} · ${c.visitas_con_favorita} de ${c.visitas} visitas` : '—'}</Dato>
      </Seccion>
      <Seccion titulo="Perfil personal">
        <Rejilla tipo="dos">
          {personal.map(([nombre, valor]) => (
            <Nota key={nombre} tono={nombre.startsWith('Alergias') && tieneAlergia(valor) ? 'peligro' : 'normal'} className="gap-1!">
              <span className="text-[13px] text-chocolate-suave">{nombre}</span>
              <span>{valor ?? 'Por preguntar'}</span>
            </Nota>
          ))}
          <Nota tono="exito" className="gap-1!">
            <span className="text-[13px] text-chocolate-suave">Datos personales</span>
            <span>Autorizó tratamiento el {fechaCorta(diaDe(c.acepta_datos_en))} · Ley 1581 de 2012</span>
          </Nota>
        </Rejilla>
      </Seccion>
    </>
  )
}
