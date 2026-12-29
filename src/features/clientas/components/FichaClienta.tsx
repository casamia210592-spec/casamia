import { useState } from 'react'
import { usePaneles } from '../../../components/layout/paneles'
import { Avatar } from '../../../components/ui/Avatar'
import { Boton } from '../../../components/ui/Boton'
import { Estado } from '../../../components/ui/Estado'
import { Etiqueta } from '../../../components/ui/Etiqueta'
import { Panel } from '../../../components/ui/Panel'
import { Pestanas } from '../../../components/ui/Pestanas'
import { useSesion } from '../../auth/hooks/useSesion'
import { useClienta } from '../hooks/useClientas'
import { textoCumple } from '../reglas'
import { CifrasClienta } from './CifrasClienta'
import { EtiquetaClienta } from './EtiquetaClienta'
import { FichaFidelidad } from './FichaFidelidad'
import { FichaHistorial } from './FichaHistorial'
import { FichaPerfil } from './FichaPerfil'

const PESTANAS = [
  { valor: 'perfil', texto: 'Perfil' },
  { valor: 'historial', texto: 'Historial' },
  { valor: 'puntos', texto: 'Puntos y bonos' },
] as const

export function FichaClienta({ id }: { id: string }) {
  const { abrir, cerrar } = usePaneles()
  const { esEstilista, puede } = useSesion()
  const consulta = useClienta(id)
  const [pestana, setPestana] = useState<(typeof PESTANAS)[number]['valor']>('perfil')
  const c = consulta.datos
  const cumple = c && textoCumple(c.cumple_dia, c.cumple_mes)

  return (
    <Panel titulo="Ficha de la clienta" alCerrar={cerrar} ancho cabecera={c && (
      <div className="flex items-start gap-4">
        <Avatar nombre={c.nombre} tamano="grande" tono={c.etiqueta === 'vip' ? 'fuerte' : 'claro'} />
        <div className="flex min-w-0 flex-col gap-2">
          <h2 className="font-titulo text-2xl leading-tight tracking-wide">{c.nombre}</h2>
          <div className="flex flex-wrap items-center gap-1.5">
            <EtiquetaClienta codigo={c.etiqueta} />
            {c.nivel && <Etiqueta>Nivel {c.nivel}</Etiqueta>}
            {cumple && <span className="text-[13px] text-chocolate-suave">Cumple el {cumple}</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={`https://wa.me/57${c.celular}`} target="_blank" rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-xl border border-salvia-borde px-4 text-sm font-medium text-salvia-oscuro hover:bg-salvia-claro">WhatsApp</a>
            {!esEstilista && puede('agenda') && <Boton chico onClick={() => abrir({ tipo: 'nuevaCita', clientaId: c.id })}>Agendar</Boton>}
            {!esEstilista && puede('clientas') && <Boton chico variante="suave" onClick={() => abrir({ tipo: 'formClienta', id: c.id })}>Editar</Boton>}
          </div>
        </div>
      </div>
    )}>
      <Estado consulta={consulta}>
        {(clienta) => (
          <>
            <CifrasClienta clienta={clienta} />
            <Pestanas opciones={[...PESTANAS]} valor={pestana} alElegir={setPestana} />
            {pestana === 'perfil' && <FichaPerfil clienta={clienta} />}
            {pestana === 'historial' && <FichaHistorial id={id} />}
            {pestana === 'puntos' && <FichaFidelidad clienta={clienta} />}
          </>
        )}
      </Estado>
    </Panel>
  )
}
