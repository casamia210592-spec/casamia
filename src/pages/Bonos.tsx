import { useState } from 'react'
import { Boton } from '../components/ui/Boton'
import { Encabezado } from '../components/ui/Encabezado'
import { Estado } from '../components/ui/Estado'
import { Subtitulo } from '../components/ui/Subtitulo'
import { BonoReferido } from '../features/bonos/components/BonoReferido'
import { FormularioBono } from '../features/bonos/components/FormularioBono'
import { PlantillasBono } from '../features/bonos/components/PlantillasBono'
import { ResumenBonos } from '../features/bonos/components/ResumenBonos'
import { TablaBonos } from '../features/bonos/components/TablaBonos'
import { VerBono } from '../features/bonos/components/VerBono'
import { useBonos, usePlantillas } from '../features/bonos/hooks/useBonos'
import type { Plantilla } from '../features/bonos/types'

const PAGINA = 30

export default function Bonos() {
  const [limite, setLimite] = useState(PAGINA)
  const lista = useBonos(limite)
  const { datos: plantillas = [] } = usePlantillas()
  const [crear, setCrear] = useState<Plantilla | null>(null)
  const [ver, setVer] = useState<string | null>(null)
  const base = plantillas.find((p) => p.predeterminada) ?? plantillas[0]
  const bono = lista.datos?.bonos.find((b) => b.codigo === ver)

  return (
    <>
      <Encabezado titulo="Bonos de regalo" detalle="Una forma de tener presente a alguien.">
        <Boton icono="mas" disabled={!base} onClick={() => setCrear(base)}>Crear bono</Boton>
      </Encabezado>
      <ResumenBonos />
      <Subtitulo>Plantillas para fechas fuertes</Subtitulo>
      <PlantillasBono plantillas={plantillas.filter((p) => !p.predeterminada)} alUsar={setCrear} />
      <Subtitulo>Bonos</Subtitulo>
      <Estado consulta={lista}>
        {({ bonos, total }) => (
          <>
            <TablaBonos bonos={bonos} alVer={(b) => setVer(b.codigo)} />
            {total > bonos.length && <Boton variante="secundario" className="self-center" onClick={() => setLimite((l) => l + PAGINA)}>Ver más ({total - bonos.length})</Boton>}
          </>
        )}
      </Estado>
      <BonoReferido />
      {crear && <FormularioBono plantilla={crear} alCerrar={() => setCrear(null)} alVender={(codigo) => { setCrear(null); setVer(codigo) }} />}
      {bono && <VerBono bono={bono} alCerrar={() => setVer(null)} />}
    </>
  )
}
