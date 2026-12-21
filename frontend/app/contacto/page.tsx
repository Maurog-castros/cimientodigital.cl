import Marco, { WHATSAPP } from '../marco'
import Formulario from './formulario'
import s from './contacto.module.css'

const title = 'Contacto | Cimiento Digital'
const description = 'Cuéntanos qué tarea quieres automatizar o qué necesitas de Odoo. Te respondemos por correo.'

export const metadata = {
  title: process.env.GITHUB_REF_NAME === 'main' ? title : `Vista previa | ${title}`,
  description,
  openGraph: { title, description, url: '/contacto/', siteName: 'Cimiento Digital', locale: 'es_CL', type: 'website' },
}

export default function Contacto() {
  return (
    <Marco>
      <section className={s.contacto}>
        <div className={s.intro}>
          <h1>Cuéntanos qué necesitas</h1>
          <p>Una tarea que se repite, una implementación de Odoo o un sistema que hay que conectar. Dinos qué hacen hoy y con qué herramientas.</p>
          <p>¿Prefieres conversar? <a href={WHATSAPP} target="_blank" rel="noopener">Escríbenos por WhatsApp al <span className={s.numero}>+56 9 2054 3893</span></a></p>
        </div>
        <Formulario />
      </section>
    </Marco>
  )
}
