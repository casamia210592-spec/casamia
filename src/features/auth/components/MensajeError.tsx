export function MensajeError({ texto }: { texto: string }) {
  if (!texto) return null
  return <p role="alert" className="rounded-xl bg-peligro-claro px-4 py-3 text-sm text-peligro">{texto}</p>
}
