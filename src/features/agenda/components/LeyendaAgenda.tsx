const ESTADOS = [['bg-oliva-medio', 'Confirmada'], ['bg-[#e9d9a8]', 'En atención'], ['bg-[#b9cdae]', 'Atendida'], ['bg-[#e6c2ba]', 'No asistió']]

export function LeyendaAgenda() {
  return (
    <ul className="flex flex-wrap gap-x-[18px] gap-y-2 text-[13px] text-gris">
      {ESTADOS.map(([color, texto]) => (
        <li key={texto} className="flex items-center gap-1.5"><span className={`size-3 rounded-full ${color}`} />{texto}</li>
      ))}
      <li className="flex items-center gap-1.5">
        <span className="h-3 w-[18px] rounded bg-[repeating-linear-gradient(135deg,#f3f1ea_0,#f3f1ea_3px,#dad8ce_3px,#dad8ce_6px)]" />Bloqueo
      </li>
    </ul>
  )
}
