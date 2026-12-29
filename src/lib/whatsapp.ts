export type MensajeWhatsApp = { celular: string; texto: string; ruta: string | null }

const enlace = (m: MensajeWhatsApp) => {
  const numero = m.celular.length === 10 ? `57${m.celular}` : m.celular
  const texto = m.texto.replaceAll('{enlace}', window.location.origin + (m.ruta ?? '/agendar'))
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
}

/**
 * Abre WhatsApp con el mensaje listo. La pestaña se abre antes de esperar la respuesta
 * porque el navegador bloquea las ventanas que no nacen directamente de un clic.
 */
export async function abrirWhatsApp(preparar: () => Promise<MensajeWhatsApp>): Promise<void> {
  const ventana = window.open('', '_blank')
  try {
    const url = enlace(await preparar())
    if (ventana) {
      ventana.opener = null
      ventana.location.href = url
    } else window.location.href = url
  } catch (e) {
    ventana?.close()
    throw e
  }
}
