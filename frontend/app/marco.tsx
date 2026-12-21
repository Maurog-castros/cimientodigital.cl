import { Plus_Jakarta_Sans } from 'next/font/google'
import Link from 'next/link'
import type { ReactNode } from 'react'
import s from './page.module.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] })

// El servidor de producción entrega archivos, pero todavía no resuelve la ruta /login/.
const LOGIN = process.env.GITHUB_REF_NAME === 'main' ? '/login/index.html' : '/login/'

export const WHATSAPP = 'https://wa.me/56920543893?text=' +
  encodeURIComponent('Hola, quiero conversar sobre una tarea que hoy hacemos a mano: ')

// Un brote sobre su cimiento. En fondos oscuros va la versión clara.
function Marca({ clara = false }) {
  return (
    <Link href="/" className={s.marca}>
      <img src={clara ? '/logo-blanco.svg' : '/logo.svg'} alt="Cimiento Digital" width="273" height="46" />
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
        <Marca clara />
        <p>Chile</p>
        <a href={LOGIN}>Iniciar sesión</a>
      </footer>
    </div>
  )
}
