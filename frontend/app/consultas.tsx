'use client'

import { useState } from 'react'
import s from './secciones.module.css'

type Consulta = { pregunta: string; respuesta: string; filas: [string, string][]; fuente: string; sigue: string }

const consultas: Consulta[] = [
  {
    pregunta: '¿Qué facturas de proveedores vencen esta semana?',
    respuesta: 'Vencen tres, por $4.280.000 en total.',
    filas: [['Transportes Ejemplo · martes', '$1.850.000'], ['Insumos Ejemplo · jueves', '$1.430.000'], ['Envases Ejemplo · viernes', '$1.000.000']],
    fuente: 'Facturas recibidas y planilla de pagos',
    sigue: 'Prepara la lista de pagos. Finanzas la aprueba.',
  },
  {
    pregunta: '¿Qué pedidos de WhatsApp siguen sin respuesta?',
    respuesta: 'Hay tres. El más antiguo espera hace cinco horas.',
    filas: [['Almacén Ejemplo · 40 cajas', '5 horas'], ['Ferretería Ejemplo · cotización', '3 horas'], ['Café Ejemplo · cambio de fecha', '1 hora']],
    fuente: 'WhatsApp de ventas y registro de pedidos',
    sigue: 'Redacta las respuestas. Ventas las revisa y las envía.',
  },
  {
    pregunta: '¿Por qué subió el costo en noviembre?',
    respuesta: 'Subió $1.200.000 frente a octubre. La mitad viene de fletes.',
    filas: [['Fletes', '+ $600.000'], ['Insumos', '+ $430.000'], ['Horas extra', '+ $170.000']],
    fuente: 'Facturas de compra y planilla de turnos',
    sigue: 'Muestra los documentos de cada alza. Gerencia decide qué revisar.',
  },
  {
    pregunta: '¿Qué cotizaciones enviamos y nadie siguió?',
    respuesta: 'Tres llevan más de una semana sin contacto. Suman $4.340.000.',
    filas: [['Constructora Ejemplo', '$2.300.000'], ['Clínica Ejemplo', '$1.150.000'], ['Colegio Ejemplo', '$890.000']],
    fuente: 'Correos enviados y planilla de cotizaciones',
    sigue: 'Propone un mensaje para cada cliente. El vendedor decide a quién escribir.',
  },
]

export default function Consultas() {
  const [actual, setActual] = useState(0)
  const c = consultas[actual]

  return (
    <div className={s.consultas}>
      <div className={s.preguntas} role="group" aria-label="Elige una pregunta">
        {consultas.map((q, i) => (
          <button key={q.pregunta} type="button" aria-pressed={i === actual} aria-controls="respuesta" onClick={() => setActual(i)}>{q.pregunta}</button>
        ))}
      </div>
      <div id="respuesta" className={s.respuesta} aria-live="polite">
        <div key={actual} className={s.contenido}>
          <p className={s.titular}>{c.respuesta}</p>
          <dl>{c.filas.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className={s.origen}>
            <p><strong>De dónde sale</strong>{c.fuente}</p>
            <p><strong>Qué sigue</strong>{c.sigue}</p>
          </div>
        </div>
      </div>
      <p className={s.nota}>Ejemplos con datos ficticios. Las preguntas posibles dependen de los sistemas que conectemos.</p>
    </div>
  )
}
