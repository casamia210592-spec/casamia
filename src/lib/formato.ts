const pesos = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 })
const decimal = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 })
const fino = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 })

export const numero = (n: number) => fino.format(n)
export const dinero = (n: number) => (n < 0 ? '− ' : '') + '$' + pesos.format(Math.abs(Math.round(n)))
export const dineroCorto = (n: number) => (Math.abs(n) >= 1_000_000 ? `$${decimal.format(n / 1_000_000)} M` : dinero(n))

export const soloDigitos = (t: string) => t.replace(/\D/g, '')
export const aNumero = (t: string) => (soloDigitos(t) ? Number(soloDigitos(t)) : null)

export const primerNombre = (n: string) => n.trim().split(/\s+/)[0] ?? ''

export function iniciales(nombre: string): string {
  const p = nombre.trim().split(/\s+/)
  const segundo = p[p.length > 2 ? 2 : 1]
  return ((p[0]?.[0] ?? '') + (segundo?.[0] ?? '')).toUpperCase() || '—'
}

export const celular = (c: string | null) =>
  c && c.length === 10 ? `${c.slice(0, 3)} ${c.slice(3, 6)} ${c.slice(6)}` : (c ?? '—')

export const plural = (n: number, uno: string, varios: string) => `${pesos.format(n)} ${n === 1 ? uno : varios}`

export const listaTexto = (l: string[]) =>
  l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`

export const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
