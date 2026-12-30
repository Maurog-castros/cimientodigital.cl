import { Plus_Jakarta_Sans } from 'next/font/google'
import Link from 'next/link'
import type { ReactNode } from 'react'
import s from './page.module.css'
import Tema from './tema'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] })

// El servidor de producción entrega archivos, pero todavía no resuelve la ruta /login/.
const LOGIN = process.env.GITHUB_REF_NAME === 'main' ? '/login/index.html' : '/login/'

export const WHATSAPP = 'https://wa.me/56920543893?text=' +
  encodeURIComponent('Hola, quiero conversar sobre una tarea que hoy hacemos a mano: ')

// Un brote sobre su cimiento. En fondos oscuros va la versión clara; la cabecera cambia según el tema.
function Marca({ clara = false }) {
  return (
    <Link href="/" className={s.marca}>
      {!clara && <img className={s.dia} src="/logo.svg" alt="Cimiento Digital" width="273" height="46" />}
      <img className={clara ? undefined : s.noche} src="/logo-blanco.svg" alt="Cimiento Digital" width="273" height="46" />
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
          <a href="/#etapas">Planes y precios</a>
          <a href="/#soporte">Soporte</a>
          <a href="/#preguntas">Preguntas</a>
        </nav>
        <Tema />
        <a className={s.primario} href="mailto:info@cimientodigital.cl?subject=Consulta%20desde%20la%20web">Conversemos</a>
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
