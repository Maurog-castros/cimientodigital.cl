import { Plus_Jakarta_Sans } from 'next/font/google'
import Link from 'next/link'
import type { ReactNode } from 'react'
import s from './page.module.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] })

// El servidor de producción entrega archivos, pero todavía no resuelve la ruta /login/.
const LOGIN = process.env.GITHUB_REF_NAME === 'main' ? '/login/index.html' : '/login/'

export const WHATSAPP = 'https://wa.me/56920543893?text=' +
  encodeURIComponent('Hola, quiero conversar sobre una tarea que hoy hacemos a mano: ')

// Una C apoyada sobre su cimiento, con un píxel. Las versiones con texto están en public/logo*.svg.
function Marca() {
  return (
    <Link href="/" className={s.marca}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path fill="currentColor" d="M0 0h48v11H11v19H0z" />
        <path className={s.base} d="M23 16h13v13H23zM0 34h48v14H0z" />
      </svg>
      <span>Cimiento Digital</span>
    </Link>
  )
}

export default function Marco({ children }: { children: ReactNode }) {
  return (
    <div className={`${s.sitio} ${jakarta.className}`}>
      <header className={s.cabecera}>
        <Marca />
        <nav aria-label="Principal">
          <a href="/#problemas">Qué resolvemos</a>
          <a href="/#servicios">Servicios</a>
          <a href="/#etapas">Etapas y precios</a>
          <a href="/#preguntas">Preguntas</a>
        </nav>
        <Link className={s.primario} href="/contacto/">Conversemos</Link>
      </header>

      <main className={s.main}>{children}</main>

      <footer className={s.pie}>
        <Marca />
        <p>Chile</p>
        <a href={LOGIN}>Iniciar sesión</a>
      </footer>
    </div>
  )
}
