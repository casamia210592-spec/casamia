import { useState } from 'react'
import { Boton } from '../../../components/ui/Boton'
import { Campo } from '../../../components/ui/Campo'
import { Casilla } from '../../../components/ui/Casilla'
import { Nota } from '../../../components/ui/Nota'
import { diaDe, fechaLarga, horaDe } from '../../../lib/fechas'
import { dinero, mayuscula, primerNombre, soloDigitos } from '../../../lib/formato'
import { useCodigo, type Reserva } from '../hooks/useReserva'
import type { NegocioPublico, ServicioPublico } from '../types'
import { TituloPaso } from './TituloPaso'

const celularValido = (t: string) => /^(57)?3\d{9}$/.test(soloDigitos(t))

export function PasoDatos({ reserva: r, servicio, hora, negocio, alNombrar }: {
  reserva: Reserva
  servicio: ServicioPublico
  hora: string
  negocio: NegocioPublico
  alNombrar: (nombre: string) => void
}) {
  const [nombre, setNombre] = useState('')
  const [celular, setCelular] = useState('')
  const [codigo, setCodigo] = useState('')
  const [acepta, setAcepta] = useState(false)
  const codigoBien = useCodigo(codigo)
  const listo = nombre.trim().length >= 2 && celularValido(celular) && acepta
  const enviar = () => {
    alNombrar(primerNombre(nombre))
    void r.ejecutar({ servicio: servicio.id, estilista: r.est?.id ?? null, inicio: hora, nombre: nombre.trim(), celular: soloDigitos(celular), codigo: codigo.trim(), acepta })
  }
  return (
    <form className="flex flex-col gap-[22px]" onSubmit={(e) => { e.preventDefault(); if (listo) enviar() }}>
      <TituloPaso paso={4}>tus datos</TituloPaso>
      <Nota tono="salvia" className="gap-1">
        <span className="font-medium">{servicio.nombre} · {dinero(servicio.precio)}</span>
        <span>{mayuscula(fechaLarga(diaDe(hora)))}, {horaDe(hora)}{r.est ? ` con ${primerNombre(r.est.nombre)}` : ''}</span>
      </Nota>
      <Campo etiqueta="Nombre" placeholder="Tu nombre y apellido" autoComplete="name" maxLength={120} value={nombre} alCambiar={setNombre} />
      <Campo etiqueta="Celular (WhatsApp)" placeholder="3XX XXX XXXX" inputMode="tel" autoComplete="tel" value={celular} alCambiar={setCelular} />
      <Campo etiqueta="Código de referido (opcional)" autoCapitalize="characters" autoComplete="off" maxLength={20} value={codigo} alCambiar={setCodigo} />
      {codigoBien && <p className="text-[13px] font-medium text-exito">Código válido: tienes {negocio.descuento_referida_pct}% si es tu primer servicio.</p>}
      <Casilla marcada={acepta} alCambiar={setAcepta} className="items-start rounded-2xl bg-white p-4">
        Autorizo a {negocio.nombre} a tratar mis datos personales según la Ley 1581 de 2012 para agendar, recordarme la cita y enviarme beneficios.
      </Casilla>
      <Boton type="submit" disabled={!listo || r.ocupado}>{r.ocupado ? 'Agendando…' : 'Confirmar cita'}</Boton>
    </form>
  )
}
