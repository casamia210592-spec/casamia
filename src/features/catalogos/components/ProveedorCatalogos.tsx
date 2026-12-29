import type { ReactNode } from 'react'
import { Estado } from '../../../components/ui/Estado'
import { useConsulta } from '../../../hooks/useConsulta'
import { CatalogosContext } from '../hooks/useCatalogos'
import { cargarCatalogos } from '../services/catalogos.service'

export function ProveedorCatalogos({ children }: { children: ReactNode }) {
  const consulta = useConsulta(cargarCatalogos)
  return <Estado consulta={consulta}>{(datos) => <CatalogosContext value={datos}>{children}</CatalogosContext>}</Estado>
}
