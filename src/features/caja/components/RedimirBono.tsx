import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Tarjeta } from '../../../components/ui/Tarjeta'
import { useRedimirBono } from '../../bonos/hooks/useBonos'

export function RedimirBono() {
  const [codigo, setCodigo] = useState('')
  const { ejecutar, ocupado } = useRedimirBono(() => setCodigo(''))
  return (
    <Tarjeta titulo="Redimir bono">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); void ejecutar(codigo) }}>
        <Campo etiqueta="Código del bono" placeholder="CM-…" autoCapitalize="characters" value={codigo} alCambiar={setCodigo} />
        <Boton type="submit" disabled={!codigo.trim() || ocupado}>Redimir</Boton>
        <p className="text-[13px] text-chocolate-suave">Si es para pagar una cita, mejor regístralo desde la ficha de la cita con el método Bono.</p>
      </form>
    </Tarjeta>
  )
}
