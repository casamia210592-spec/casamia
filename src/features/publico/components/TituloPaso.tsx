export function TituloPaso({ paso, detalle, children }: { paso: number; detalle?: string; children: string }) {
  return (
    <>
      <div role="progressbar" aria-label="Progreso" aria-valuemin={1} aria-valuemax={4} aria-valuenow={paso} className="flex gap-1.5">
        {[1, 2, 3, 4].map((n) => <span key={n} className={`h-[5px] flex-1 rounded-full ${n <= paso ? 'bg-salvia' : 'bg-linea'}`} />)}
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] text-chocolate-suave">Paso {paso} de 4{detalle && ` · ${detalle}`}</span>
        <h1 className="font-titulo text-3xl font-light tracking-wide">{children}</h1>
      </div>
    </>
  )
}
