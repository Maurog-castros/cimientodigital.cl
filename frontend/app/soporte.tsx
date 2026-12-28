import Arbol from './arbol'
import s from './soporte.module.css'

const bolsas = [
  { nombre: 'Esencial', horas: 5, para: 'Apps básicas, 1 a 5 usuarios', precio: '$225.000', uf: '5,40', hora: '$45.000' },
  { nombre: 'Activa', horas: 10, para: 'Apps básicas', precio: '$350.000', uf: '8,40', hora: '$35.000' },
  { nombre: 'Continua', horas: 25, para: 'Apps avanzadas', precio: '$850.000', uf: '20,41', hora: '$34.000' },
  { nombre: 'Evolutiva', horas: 50, para: 'Apps avanzadas y desarrollos', precio: '$1.600.000', uf: '38,41', hora: '$32.000' },
  { nombre: 'Estratégica', horas: 100, para: 'Apps avanzadas y desarrollos', precio: '$3.000.000', uf: '72,02', hora: '$30.000' },
]

// Cada servicio se incluye desde la bolsa indicada: 0 es Esencial, 1 es Activa y 2 es Continua.
const servicios: [string, number][] = [
  ['Soporte por teléfono y correo', 0],
  ['Capacitación a usuarios', 0],
  ['Configuración', 0],
  ['Gestión del proyecto', 1],
  ['Apoyo en importación de datos', 1],
  ['Formularios, reportes y flujos', 1],
  ['Consultoría en terreno', 2],
  ['Desarrollos a medida', 2],
  ['Mejoras de rendimiento', 2],
]

export default function Soporte() {
  return (
    <>
      <h2>Soporte evolutivo: tu Odoo crece después del Go-Live</h2>
      <div className={s.soporte}>
        <div className={s.lado}>
          <Arbol />
          <p>Mesa de soporte por bolsa de horas: las usas en lo que tu operación necesite.</p>
          <a href="#contacto">Conversemos sobre tu bolsa</a>
        </div>
        <div className={s.marco} tabIndex={0} role="region" aria-label="Bolsas de horas y precios">
          <table>
            <thead>
              <tr>
                <td />
                {bolsas.map((b) => <th key={b.nombre} scope="col">{b.nombre}<strong>{b.horas} horas</strong></th>)}
              </tr>
            </thead>
            <tbody>
              <tr className={s.para}><th scope="row">Recomendada para</th>{bolsas.map((b) => <td key={b.nombre}>{b.para}</td>)}</tr>
              {servicios.map(([nombre, desde]) => (
                <tr key={nombre}>
                  <th scope="row">{nombre}</th>
                  {bolsas.map((b, i) => (
                    <td key={b.nombre}>{i >= desde
                      ? <svg viewBox="0 0 24 24" role="img" aria-label="Incluido"><path d="M4 13l5 5L20 6" /></svg>
                      : <span role="img" aria-label="No incluido">–</span>}</td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><th scope="row">Valor + IVA<small>UF referencial</small></th>{bolsas.map((b) => <td key={b.nombre}><strong>{b.precio}</strong><small>{b.uf} UF aprox.</small><small>{b.hora} la hora</small></td>)}</tr>
            </tfoot>
          </table>
        </div>
      </div>
    </>
  )
}
