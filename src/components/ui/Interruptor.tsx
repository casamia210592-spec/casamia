export function Interruptor({ activo, alCambiar, etiqueta, disabled }: {
  activo: boolean
  alCambiar: () => void
  etiqueta: string
  disabled?: boolean
}) {
  return (
    <button type="button" role="switch" aria-checked={activo} aria-label={etiqueta} onClick={alCambiar} disabled={disabled}
      className="flex h-11 shrink-0 items-center disabled:cursor-not-allowed disabled:opacity-50">
      <span className={`relative h-8 w-[54px] rounded-full transition-colors ${activo ? 'bg-salvia' : 'bg-borde'}`}>
        <span className={`absolute top-1 size-6 rounded-full bg-white transition-[left] ${activo ? 'left-[26px]' : 'left-1'}`} />
      </span>
    </button>
  )
}
