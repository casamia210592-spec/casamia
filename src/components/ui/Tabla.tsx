import type { ReactNode } from 'react'

export type Columna<T> = { titulo: string; celda: (f: T) => ReactNode; fuerte?: boolean; derecha?: boolean }

type Props<T> = {
  filas: T[]
  clave: (f: T) => string
  columnas: Columna<T>[]
  /** Cómo se ve cada fila en celular y tablet. */
  tarjeta: (f: T) => ReactNode
  vacio: string
  pie?: ReactNode
}

export function Tabla<T>({ filas, clave, columnas, tarjeta, vacio, pie }: Props<T>) {
  if (!filas.length) {
    return <p className="rounded-2xl bg-white p-8 text-center text-sm text-chocolate-suave shadow-tarjeta">{vacio}</p>
  }
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl bg-white shadow-tarjeta lg:block">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-linea">
              {columnas.map((c) => (
                <th key={c.titulo} scope="col"
                  className={`px-3 py-4 first:pl-[18px] last:pr-[18px] text-[12.5px] font-medium whitespace-nowrap text-chocolate-suave ${c.derecha ? 'text-right' : 'text-left'}`}>
                  {c.titulo}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={clave(f)} className="border-b border-linea/70 last:border-0 hover:bg-lino/50">
                {columnas.map((c) => (
                  <td key={c.titulo} className={`px-3 py-3.5 first:pl-[18px] last:pr-[18px] align-middle ${c.fuerte ? 'font-medium' : ''} ${c.derecha ? 'text-right' : ''}`}>
                    {c.celda(f)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:hidden">
        {filas.map((f) => (
          <li key={clave(f)} className="flex min-w-0 flex-col gap-3 rounded-2xl bg-white p-4 text-sm shadow-tarjeta">{tarjeta(f)}</li>
        ))}
      </ul>
      {pie}
    </>
  )
}
