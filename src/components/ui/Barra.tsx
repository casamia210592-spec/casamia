const TONOS = { oliva: 'bg-oliva', alerta: 'bg-[#c9a24b]', peligro: 'bg-peligro-medio' }

export function Barra({ porcentaje, tono = 'oliva' }: { porcentaje: number; tono?: keyof typeof TONOS }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-lino">
      <div className={`h-full rounded-full ${TONOS[tono]}`} style={{ width: `${Math.min(100, Math.max(0, porcentaje))}%` }} />
    </div>
  )
}
