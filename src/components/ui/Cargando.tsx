export function Cargando({ pantalla }: { pantalla?: boolean }) {
  return (
    <div role="status" aria-label="Cargando" className={`flex items-center justify-center p-10 ${pantalla ? 'min-h-dvh' : ''}`}>
      <span className="size-8 animate-spin rounded-full border-2 border-salvia-claro border-t-salvia" />
    </div>
  )
}
