'use client'

import { useState, type FormEvent } from 'react'
import s from './contacto.module.css'

const FALLA = 'No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp.'

export default function Formulario() {
  const [estado, setEstado] = useState<'listo' | 'enviando' | 'enviado'>('listo')
  const [error, setError] = useState('')

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const datos = new FormData(event.currentTarget)
    setError('')
    setEstado('enviando')
    try {
      const res = await fetch('/contacto/enviar.php', { method: 'POST', body: datos })
      // Solo el servidor propio responde 201: cualquier otra cosa no es un envío confirmado.
      if (res.status === 201) return setEstado('enviado')
      setError([422, 429].includes(res.status) ? await res.text() : FALLA)
    } catch {
      setError(FALLA)
    }
    setEstado('listo')
  }

  if (estado === 'enviado') {
    return (
      <div className={s.enviado} role="status">
        <h2>Recibimos tu mensaje</h2>
        <p>Te responderemos al correo que nos dejaste.</p>
      </div>
    )
  }

  return (
    <form className={s.formulario} method="post" action="/contacto/enviar.php" onSubmit={enviar}>
      <label htmlFor="nombre">Nombre</label>
      <input id="nombre" name="nombre" autoComplete="name" maxLength={100} required />
      <label htmlFor="correo">Correo</label>
      <input id="correo" name="correo" type="email" autoComplete="email" maxLength={254} required />
      <label htmlFor="empresa">Empresa <span>(opcional)</span></label>
      <input id="empresa" name="empresa" autoComplete="organization" maxLength={100} />
      <label htmlFor="mensaje">Mensaje</label>
      <textarea id="mensaje" name="mensaje" rows={6} maxLength={4000} aria-describedby="aviso" required />
      <p id="aviso" className={s.aviso}>No envíes contraseñas ni datos de tus clientes.</p>
      {/* Campo trampa: las personas no lo ven y los robots suelen llenarlo. */}
      <div className={s.trampa} aria-hidden="true">
        <label htmlFor="sitio_web">No llenar</label>
        <input id="sitio_web" name="sitio_web" tabIndex={-1} autoComplete="off" />
      </div>
      <p className={s.error} role="alert">{error}</p>
      <button type="submit" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}</button>
    </form>
  )
}
