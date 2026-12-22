'use client'

import s from './page.module.css'

// El tema vive en <html data-tema>; el CSS decide qué ícono mostrar.
function alternar() {
  const raiz = document.documentElement
  const tema = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro'
  raiz.dataset.tema = tema
  try { localStorage.setItem('tema', tema) } catch { /* Sin almacenamiento, dura hasta recargar. */ }
}

export default function Tema() {
  return (
    <button type="button" className={s.tema} aria-label="Cambiar entre modo claro y oscuro" title="Cambiar entre modo claro y oscuro" onClick={alternar}>
      <svg className={s.dia} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7z" fill="#cbb8e8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <svg className={s.noche} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="#fbc8a2" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="4.6" fill="#fbc8a2" />
      </svg>
    </button>
  )
}
