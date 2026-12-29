const ESTADOS = [['bg-salvia-medio', 'Confirmada'], ['bg-dorado', 'En atención'], ['bg-salvia', 'Atendida'], ['bg-nude', 'No asistió']]

export function LeyendaAgenda() {
  return (
    <ul className="flex flex-wrap gap-x-[18px] gap-y-2 text-[13px] text-chocolate-suave">
      {ESTADOS.map(([color, texto]) => (
        <li key={texto} className="flex items-center gap-1.5"><span className={`size-3 rounded-full ${color}`} />{texto}</li>
      ))}
      <li className="flex items-center gap-1.5">
        <span className="h-3 w-[18px] rounded bg-[repeating-linear-gradient(135deg,var(--color-white)_0,var(--color-white)_3px,var(--color-nude)_3px,var(--color-nude)_6px)]" />Bloqueo
      </li>
    </ul>
  )
}
