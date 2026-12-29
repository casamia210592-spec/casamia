import type { ReactNode } from 'react'

export function Subtitulo({ children }: { children: ReactNode }) {
  return <h2 className="font-titulo text-[21px]">{children}</h2>
}
