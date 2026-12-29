import { useEffect, useRef } from 'react'

/** Popover: así queda por encima de los paneles abiertos (que viven en la capa superior del navegador). */
export function Aviso({ texto }: { texto: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !texto) return
    el.showPopover()
    return () => el.hidePopover()
  }, [texto])

  return (
    <div ref={ref} popover="manual" role="status" aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-auto bottom-24 mx-auto w-fit max-w-[calc(100%-2rem)] animate-entrar rounded-2xl bg-chocolate px-5 py-3.5 text-sm text-white md:bottom-8 md:max-w-lg">
      {texto}
    </div>
  )
}
