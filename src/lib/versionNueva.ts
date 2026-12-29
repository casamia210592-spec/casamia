const CLAVE = 'casamia.recarga'
const ESPERA_MS = 30_000

/**
 * Al publicar una versión nueva cambian los nombres de los archivos, y una pestaña que quedó abierta
 * pide unos que ya no existen. Se recarga para tomar la versión actual; si acaba de recargar, no insiste.
 */
export function actualizarSiHayVersionNueva(): void {
  window.addEventListener('vite:preloadError', (e) => {
    if (Date.now() - Number(sessionStorage.getItem(CLAVE) ?? 0) < ESPERA_MS) return
    sessionStorage.setItem(CLAVE, String(Date.now()))
    e.preventDefault()
    window.location.reload()
  })
}
