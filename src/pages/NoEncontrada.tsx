import { Link } from 'react-router-dom'

export default function NoEncontrada() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-titulo text-3xl font-light">esta página no existe</h1>
      <Link to="/" className="inline-flex min-h-11 items-center text-salvia-oscuro underline">Volver al inicio</Link>
    </main>
  )
}
