import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { ProveedorCatalogos } from '../../features/catalogos/components/ProveedorCatalogos'
import { Cargando } from '../ui/Cargando'
import { BarraInferior } from './BarraInferior'
import { Cabecera } from './Cabecera'
import { MenuLateral } from './MenuLateral'
import { ProveedorPaneles } from './ProveedorPaneles'

export function MarcoApp() {
  return (
    <ProveedorCatalogos>
      <ProveedorPaneles>
        <div className="flex min-h-dvh">
          <MenuLateral />
          <div className="flex min-w-0 flex-1 flex-col">
            <Cabecera />
            <main className="flex flex-1 flex-col gap-5 px-4 pt-[18px] pb-28 md:gap-7 md:px-6 md:pt-6 md:pb-14 lg:px-10 lg:pt-8">
              <Suspense fallback={<Cargando />}><Outlet /></Suspense>
            </main>
          </div>
        </div>
        <BarraInferior />
      </ProveedorPaneles>
    </ProveedorCatalogos>
  )
}
