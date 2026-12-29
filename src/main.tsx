import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/poppins/latin-300.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/josefin-sans/latin-300.css'
import '@fontsource/josefin-sans/latin-400.css'
import './index.css'
import App from './App'
import { ProveedorSesion } from './features/auth/components/ProveedorSesion'
import { ProveedorDatos } from './hooks/ProveedorDatos'
import { hayConfiguracion } from './lib/supabase'
import { actualizarSiHayVersionNueva } from './lib/versionNueva'
import { SinConfigurar } from './pages/SinConfigurar'

actualizarSiHayVersionNueva()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {hayConfiguracion ? (
      <BrowserRouter>
        <ProveedorDatos>
          <ProveedorSesion><App /></ProveedorSesion>
        </ProveedorDatos>
      </BrowserRouter>
    ) : <SinConfigurar />}
  </StrictMode>,
)
