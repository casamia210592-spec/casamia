/** Se muestra si faltan las llaves de Supabase en .env.local. */
export function SinConfigurar() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center gap-4 p-6">
      <h1 className="font-titulo text-3xl font-light">falta conectar la base de datos</h1>
      <p>Copia <strong>.env.example</strong> como <strong>.env.local</strong>, pon la URL y la llave pública de tu proyecto de Supabase y reinicia la app.</p>
      <p className="text-sm text-gris">El paso a paso está en README.md.</p>
    </main>
  )
}
