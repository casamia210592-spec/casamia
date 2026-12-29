import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MarcoApp } from './components/layout/MarcoApp'
import { Cargando } from './components/ui/Cargando'
import { RutaModulo } from './features/auth/components/RutaModulo'
import { RutaProtegida } from './features/auth/components/RutaProtegida'
import Ingresar from './pages/Ingresar'

/** Código del módulo en la base → su ruta y su página. Cada página se descarga al entrar. */
const MODULOS = [
  { codigo: 'inicio', ruta: '/', Pagina: lazy(() => import('./pages/Inicio')) },
  { codigo: 'agenda', ruta: '/agenda', Pagina: lazy(() => import('./pages/Agenda')) },
  { codigo: 'clientas', ruta: '/clientas', Pagina: lazy(() => import('./pages/Clientas')) },
  { codigo: 'puntos', ruta: '/puntos', Pagina: lazy(() => import('./pages/Puntos')) },
  { codigo: 'bonos', ruta: '/bonos', Pagina: lazy(() => import('./pages/Bonos')) },
  { codigo: 'auto', ruta: '/automatizaciones', Pagina: lazy(() => import('./pages/Automatizaciones')) },
  { codigo: 'caja', ruta: '/caja', Pagina: lazy(() => import('./pages/Caja')) },
  { codigo: 'ventas', ruta: '/ventas', Pagina: lazy(() => import('./pages/Ventas')) },
  { codigo: 'estilistas', ruta: '/estilistas', Pagina: lazy(() => import('./pages/Estilistas')) },
  { codigo: 'prov', ruta: '/proveedores', Pagina: lazy(() => import('./pages/Proveedores')) },
  { codigo: 'servicios', ruta: '/servicios', Pagina: lazy(() => import('./pages/Servicios')) },
  { codigo: 'reportes', ruta: '/reportes', Pagina: lazy(() => import('./pages/Reportes')) },
  { codigo: 'usuarios', ruta: '/usuarios', Pagina: lazy(() => import('./pages/Usuarios')) },
]
const Agendar = lazy(() => import('./pages/Agendar'))
const Encuesta = lazy(() => import('./pages/Encuesta'))
const Recuperar = lazy(() => import('./pages/Recuperar'))
const NuevaClave = lazy(() => import('./pages/NuevaClave'))
const NoEncontrada = lazy(() => import('./pages/NoEncontrada'))

export default function App() {
  return (
    <Suspense fallback={<Cargando pantalla />}>
      <Routes>
        <Route path="/ingresar" element={<Ingresar />} />
        <Route path="/recuperar" element={<Recuperar />} />
        <Route path="/nueva-clave" element={<NuevaClave />} />
        <Route path="/agendar" element={<Agendar />} />
        <Route path="/encuesta/:token" element={<Encuesta />} />
        <Route element={<RutaProtegida />}>
          <Route element={<MarcoApp />}>
            {MODULOS.map(({ codigo, ruta, Pagina }) => (
              <Route key={codigo} path={ruta} element={<RutaModulo modulo={codigo}><Pagina /></RutaModulo>} />
            ))}
          </Route>
        </Route>
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </Suspense>
  )
}
