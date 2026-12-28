import Link from 'next/link'
import Consultas from './consultas'
import { documentos, type Documento } from './documentos'
import Marco, { WHATSAPP } from './marco'
import Senales from './senales'
import Slider from './slider'
import Vistas from './vistas'
import s from './page.module.css'

const problemas: { titulo: string; dibujos: Documento[]; antes: string; despues: string }[] = [
  {
    titulo: 'Facturas y documentos',
    dibujos: ['correo', 'factura'],
    antes: 'Alguien abre cada PDF, copia los datos y busca la orden de compra.',
    despues: 'Los datos llegan leídos y comparados. Tu equipo revisa solo las diferencias.',
  },
  {
    titulo: 'Pedidos y consultas por WhatsApp',
    dibujos: ['nota', 'pedido'],
    antes: 'Los mensajes se acumulan y el pedido se vuelve a escribir en otro sistema.',
    despues: 'Cada mensaje queda clasificado y registrado. Los casos difíciles pasan a una persona.',
  },
  {
    titulo: 'Reportes de gestión',
    dibujos: ['boleta', 'planilla'],
    antes: 'Se juntan planillas de varias áreas y se corrigen antes de cada reunión.',
    despues: 'El reporte se arma con los datos de origen y muestra de dónde sale cada cifra.',
  },
]

const etapas = [
  {
    nombre: 'Auditoría',
    plazo: '1 semana',
    texto: 'Elegimos qué tarea conviene automatizar primero, con tus tiempos y volúmenes.',
    incluye: ['Mapa del proceso de un área', 'Impacto y esfuerzo de cada opción', 'Riesgos', 'Plan de implementación'],
    fuera: 'Construir la automatización',
    precio: '12 UF',
    detalle: '+ IVA, precio fijo. Se descuenta completa si contratas la básica dentro de 60 días.',
  },
  {
    nombre: 'Implementación básica',
    plazo: '5 semanas',
    texto: 'Construimos el flujo funcionando con tus datos y lo medimos contra la forma actual.',
    incluye: ['Compras, Ventas, Inventario y Contabilidad', 'Parametrización de la base de datos y carga de datos maestros', 'Pruebas (UAT) y capacitación a usuarios', '3 semanas de soporte post Go-Live'],
    fuera: 'Automatizaciones ni desarrollos',
    precio: '55 a 75 UF',
    detalle: '+ IVA, según la complejidad de tus flujos. Cubre todo el servicio de implementación.',
  },
  {
    nombre: 'Implementación personalizada',
    plazo: '8 semanas',
    texto: 'Adaptamos Odoo a tu operación, según el alcance funcional del proyecto.',
    incluye: ['Módulos de Odoo según tu necesidad', 'Un desarrollo a medida sin costo'],
    fuera: 'Desarrollos adicionales. Se hacen con cotización previa',
    precio: 'Según alcance',
    detalle: '+ IVA. Depende de los módulos y del alcance del proyecto.',
  },
  {
    nombre: 'Operación',
    plazo: 'Mensual',
    texto: 'Mantenemos el flujo en marcha y lo mejoramos después del Go-Live.',
    incluye: ['Monitoreo y alertas', 'Correcciones', 'Hasta 3 horas de mejoras al mes', 'Documentación al día'],
    fuera: 'Flujos nuevos sin acordar antes su alcance',
    precio: 'Desde 6 UF al mes',
    detalle: '+ IVA, por un flujo. Sin permanencia mínima.',
  },
]

const servicios = [
  { titulo: 'Software e integraciones', texto: 'Construimos lo que falta y conectamos lo que ya tienes.', incluye: 'Sitios y aplicaciones web, APIs, Odoo' },
  { titulo: 'Cloud y DevOps', texto: 'Movemos tus sistemas a la nube y automatizamos cada publicación.', incluye: 'AWS, Azure, Google Cloud, migraciones, CI/CD' },
  { titulo: 'Datos y reportes', texto: 'Reunimos tus cifras en un lugar y avisamos cuando algo cambia.', incluye: 'Tableros, indicadores, alertas' },
  { titulo: 'Soporte y evolución', texto: 'Mantenemos lo que está funcionando y lo mejoramos con el uso.', incluye: 'Monitoreo, correcciones, mejoras' },
]

const preguntas = [
  ['¿Qué pasa si la IA se equivoca?', 'Definimos qué puede hacer sola y qué necesita aprobación. Cada ejecución queda registrada para revisar qué leyó, qué propuso y quién decidió.'],
  ['¿Tengo que cambiar mi sistema?', 'Depende de lo que uses hoy. En la auditoría vemos qué conviene pasar a Odoo y qué se puede mantener.'],
  ['¿Usan mis datos para entrenar modelos?', 'No sin tu autorización explícita. Antes de empezar dejamos por escrito qué datos se usan, dónde se guardan y por cuánto tiempo.'],
  ['¿Sirve si solo uso WhatsApp y Excel?', 'Sí. Es un buen punto de partida si la tarea se repite y tiene reglas que tu equipo puede explicar.'],
  ['¿Y si no conviene automatizar?', 'Te lo decimos en la auditoría, con las razones. Te quedas con el mapa del proceso.'],
]

export default function Home() {
  return (
    <Marco>
      <Vistas />
      <Slider />

      <section id="senales" className={`${s.banda} ${s.arena}`}><Senales /></section>

      <section id="problemas" className={s.banda}>
        <h2>Empieza por una tarea que tu equipo repite todos los días</h2>
        <div className={s.problemas}>
          {problemas.map((p) => (
            <article key={p.titulo}>
              <div className={s.dibujos} aria-hidden="true">{p.dibujos.map((d) => <span key={d}>{documentos[d]}</span>)}</div>
              <h3>{p.titulo}</h3>
              <p className={s.antes}><strong>Hoy</strong>{p.antes}</p>
              <p className={s.despues}><strong>Con el flujo</strong>{p.despues}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="servicios" className={`${s.banda} ${s.arena} ${s.servicios}`}>
        <div>
          <h2>También construimos y operamos</h2>
          <p>La IA necesita sistemas que funcionen. Si falta una pieza, la hacemos nosotros.</p>
        </div>
        <dl>
          {servicios.map((v) => (
            <div key={v.titulo}>
              <dt>{v.titulo}</dt>
              <dd>{v.texto}</dd>
              <dd className={s.incluye}>{v.incluye}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="consultas" className={`${s.banda} ${s.oscura}`}>
        <h2>Pregunta por tu negocio y mira de dónde sale la respuesta</h2>
        <Consultas />
      </section>

      <section id="etapas" className={s.banda}>
        <h2>Avanzas por etapas y puedes detenerte en cualquiera</h2>
        <div className={s.etapas}>
          {etapas.map((e) => (
            <article key={e.nombre}>
              <h3>{e.nombre}</h3>
              <p className={s.plazo}>{e.plazo}</p>
              <p>{e.texto}</p>
              <ul>{e.incluye.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className={s.fuera}><strong>No incluye:</strong> {e.fuera}.</p>
              <p className={s.precio}><strong>{e.precio}</strong>{e.detalle}</p>
            </article>
          ))}
        </div>
        <p className={s.aparte}>El consumo de IA, WhatsApp y licencias se paga aparte. Te entregamos una estimación antes de empezar.</p>
      </section>

      <section id="preguntas" className={`${s.banda} ${s.arena} ${s.faq}`}>
        <h2>Lo que conviene preguntar antes de contratar</h2>
        <div>
          {preguntas.map(([q, a]) => <details key={q} name="preguntas"><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <section id="contacto" className={`${s.banda} ${s.contacto}`}>
        <h2>Cuéntanos una tarea. En 30 minutos vemos si vale la pena automatizarla.</h2>
        <div>
          <p>Dinos qué hacen, cada cuánto y con qué herramientas. No envíes contraseñas ni datos de tus clientes.</p>
          <a className={s.primario} href={WHATSAPP} target="_blank" rel="noopener">Escribir por WhatsApp</a>
          <Link className={s.alternativa} href="/contacto/">Escribir por correo</Link>
        </div>
      </section>
    </Marco>
  )
}
