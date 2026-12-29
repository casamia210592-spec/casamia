import { useEffect, useRef, type ReactNode } from 'react'
import { BotonIcono } from './BotonIcono'

type Props = {
  titulo: string
  alCerrar: () => void
  /** Reemplaza el título en la cabecera (fichas). */
  cabecera?: ReactNode
  pie?: ReactNode
  ancho?: boolean
  children: ReactNode
}

/** Panel lateral; en celular ocupa toda la pantalla. */
export function Panel({ titulo, alCerrar, cabecera, pie, ancho, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    d?.showModal()
    return () => d?.close()
  }, [])

  return (
    <dialog ref={ref} aria-label={titulo}
      onCancel={(e) => { e.preventDefault(); alCerrar() }}
      onClick={(e) => { if (e.target === e.currentTarget) alCerrar() }}
      className={`fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none bg-white text-chocolate shadow-panel backdrop:bg-chocolate/30 ${
        ancho ? 'md:w-[620px]' : 'md:w-[480px]'}`}>
      <div className="flex h-full flex-col">
        <header className="flex items-start gap-4 border-b border-linea p-4 md:px-7 md:py-5">
          <div className="min-w-0 flex-1 self-center">
            {cabecera ?? <h2 className="font-titulo text-[21px] tracking-wide">{titulo}</h2>}
          </div>
          <BotonIcono icono="cerrar" etiqueta="Cerrar" onClick={alCerrar} />
        </header>
        <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-[18px] md:px-7 md:py-6">{children}</div>
        {pie && <footer className="flex flex-wrap justify-end gap-3 border-t border-linea px-4 py-3 *:flex-1 md:px-7 md:py-4 md:*:flex-none">{pie}</footer>}
      </div>
    </dialog>
  )
}
