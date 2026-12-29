import { useState } from 'react'
import { AreaTexto } from '../../../components/ui/AreaTexto'
import { Boton } from '../../../components/ui/Boton'
import { useResponder } from '../hooks/useEncuesta'

const NOTAS = [1, 2, 3, 4, 5]

export function FormularioEncuesta({ token, nombre, yaRespondida }: { token: string; nombre: string; yaRespondida: boolean }) {
  const [nota, setNota] = useState<number | null>(null)
  const [comentario, setComentario] = useState('')
  const { ejecutar, ocupado, enviada } = useResponder()
  if (enviada) {
    return (
      <div className="flex flex-col items-start gap-4">
        <h1 className="font-titulo text-3xl font-light tracking-wide">gracias, {nombre.toLowerCase()}</h1>
        <p>Tu opinión nos ayuda a atenderte mejor.</p>
        {enviada.resena && (
          <a href={enviada.resena} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-2xl bg-oliva px-5 text-[15px] font-medium text-white hover:bg-oliva-oscuro">
            Dejar una reseña
          </a>
        )}
      </div>
    )
  }
  if (yaRespondida) return <p className="text-base">Ya recibimos tu respuesta. ¡Gracias, {nombre}!</p>
  return (
    <form className="flex flex-col gap-[22px]" onSubmit={(e) => { e.preventDefault(); if (nota) void ejecutar(token, nota, comentario) }}>
      <h1 className="font-titulo text-3xl font-light tracking-wide">{nombre.toLowerCase()}, ¿cómo te fue?</h1>
      <div role="group" aria-label="Calificación de 1 a 5" className="grid grid-cols-5 gap-2">
        {NOTAS.map((n) => (
          <button key={n} type="button" aria-pressed={nota === n} onClick={() => setNota(n)}
            className={`h-16 rounded-2xl border font-titulo text-2xl ${nota === n ? 'border-oliva bg-oliva text-white' : 'border-lino bg-white hover:border-oliva-medio'}`}>
            {n}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-[13px] text-gris"><span>Nada bien</span><span>Me encantó</span></div>
      <AreaTexto etiqueta="¿Algo que quieras contarnos? (opcional)" maxLength={500} value={comentario} alCambiar={setComentario} />
      <Boton type="submit" disabled={!nota || ocupado}>Enviar</Boton>
    </form>
  )
}
