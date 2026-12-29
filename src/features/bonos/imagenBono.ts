import logotipo from '../../assets/marca/logotipo.svg'
import { textoSobre } from './reglas'

export type DatosTarjeta = { titulo: string; mensaje: string; para: string; de: string; codigo: string; vence: string; color: string; negocio: string }

function partir(ctx: CanvasRenderingContext2D, texto: string, ancho: number): string[] {
  const lineas: string[] = []
  let actual = ''
  for (const palabra of texto.split(/\s+/)) {
    const prueba = actual ? `${actual} ${palabra}` : palabra
    if (ctx.measureText(prueba).width > ancho && actual) {
      lineas.push(actual)
      actual = palabra
    } else actual = prueba
  }
  return actual ? [...lineas, actual] : lineas
}

/** El logo es de un solo color y se adapta al fondo de la tarjeta. */
async function logoEn(color: string, ancho: number): Promise<HTMLCanvasElement> {
  const imagen = new Image()
  imagen.src = logotipo
  await imagen.decode()
  const lienzo = document.createElement('canvas')
  lienzo.width = ancho
  lienzo.height = Math.round((ancho * 280) / 1604)
  const ctx = lienzo.getContext('2d')
  if (!ctx) throw new Error('Este navegador no puede crear la imagen.')
  ctx.drawImage(imagen, 0, 0, lienzo.width, lienzo.height)
  ctx.globalCompositeOperation = 'source-in'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, lienzo.width, lienzo.height)
  return lienzo
}

/** Dibuja la tarjeta del bono y la descarga en PNG para enviarla por WhatsApp. */
export async function descargarTarjeta(d: DatosTarjeta): Promise<void> {
  await Promise.all(['300 30px Sora', '500 30px Sora'].map((f) => document.fonts.load(f)))
  const logo = await logoEn(textoSobre(d.color), 400)
  const lienzo = document.createElement('canvas')
  lienzo.width = 1200
  lienzo.height = 760
  const ctx = lienzo.getContext('2d')
  if (!ctx) throw new Error('Este navegador no puede crear la imagen.')
  ctx.fillStyle = d.color
  ctx.fillRect(0, 0, 1200, 760)
  ctx.strokeStyle = `${textoSobre(d.color)}59`
  ctx.lineWidth = 2
  for (const [x, y, r] of [[1080, 80, 260], [960, 740, 150]]) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.fillStyle = textoSobre(d.color)
  ctx.drawImage(logo, 80, 76)
  ctx.font = '300 28px Sora'
  ctx.fillText('Bono de regalo', 80, 236)
  ctx.font = '300 72px Sora'
  partir(ctx, d.titulo, 1000).slice(0, 2).forEach((l, i) => ctx.fillText(l, 80, 320 + i * 82))
  ctx.font = '300 30px Sora'
  partir(ctx, d.mensaje, 860).slice(0, 3).forEach((l, i) => ctx.fillText(l, 80, 472 + i * 44))
  ctx.fillText(`Para ${d.para} · de ${d.de}`, 80, 650, 700)
  ctx.font = '300 24px Sora'
  ctx.fillText(`Vence el ${d.vence}`, 80, 695)
  ctx.font = '500 34px Sora'
  ctx.textAlign = 'right'
  ctx.fillText(d.codigo, 1120, 650)

  const imagen = await new Promise<Blob | null>((listo) => lienzo.toBlob(listo, 'image/png'))
  if (!imagen) throw new Error('No pudimos crear la imagen.')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(imagen)
  a.download = `bono-${d.codigo}.png`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
