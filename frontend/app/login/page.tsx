'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { API_URL } from '../../lib/config'

type Usuario = { id: number; email: string; nombre: string }

const api = (path: string, init?: RequestInit) => fetch(API_URL + path, { credentials: 'include', ...init })

export default function Login() {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api('/auth/me')
      .then(async (res) => {
        if (res.ok) setUsuario(await res.json())
        else if (res.status !== 401) setError('El servicio no está disponible. Intenta más tarde.')
      })
      .catch(() => setError('No pudimos conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(event.currentTarget))
    setError('')
    setSending(true)
    try {
      const res = await api('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if (res.ok) setUsuario(await res.json())
      else setError(res.status === 401
        ? 'Correo o contraseña incorrectos. Tras varios intentos, espera 15 minutos.'
        : 'El servicio no está disponible. Intenta más tarde.')
    } catch {
      setError('No pudimos conectar con el servidor.')
    } finally {
      setSending(false)
    }
  }

  async function logout() {
    setError('')
    try {
      const res = await api('/auth/logout', { method: 'POST' })
      if (!res.ok) throw new Error()
      setUsuario(null)
    } catch {
      setError('No pudimos cerrar tu sesión. Intenta de nuevo.')
    }
  }

  return (
    <main>
      <h1 className="login-title">{usuario ? `Hola, ${usuario.nombre || usuario.email}` : 'Iniciar sesión'}</h1>
      {loading && <p>Cargando…</p>}
      {!loading && !usuario && (
        <form className="login-form" method="post" onSubmit={login}>
          <label htmlFor="email">Correo</label>
          <input id="email" name="email" type="email" autoComplete="username" maxLength={254} required />
          <label htmlFor="password">Contraseña</label>
          <input id="password" name="password" type="password" autoComplete="current-password" maxLength={200} required />
          <button type="submit" disabled={sending}>{sending ? 'Entrando…' : 'Entrar'}</button>
        </form>
      )}
      {usuario && <button type="button" onClick={logout}>Cerrar sesión</button>}
      <p className="login-error" role="alert">{error}</p>
    </main>
  )
}
