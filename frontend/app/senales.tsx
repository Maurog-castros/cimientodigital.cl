'use client'

import { useState } from 'react'
import s from './secciones.module.css'

const senales = [
  'Una misma cifra cambia según a quién le preguntes.',
  'Si falta una persona, el proceso se detiene.',
  'Alguien vuelve a escribir datos que ya estaban en otro sistema.',
  'Hay pedidos o facturas que aparecen cuando ya es tarde.',
  'Existe una planilla que nadie se atreve a tocar.',
]

export default function Senales() {
  const [marcadas, setMarcadas] = useState<number[]>([])
  const n = marcadas.length
  const mensaje = n === 0
    ? 'Marca las que ocurren en tu empresa.'
    : n === 1
      ? 'Una ya es un buen punto de partida para conversar.'
      : `Reconoces ${n}. En la primera reunión vemos cuál conviene resolver primero.`

  return (
    <div className={s.senales}>
      <div>
        <h2>¿Cuántas de estas te suenan?</h2>
        <p className={s.conteo} aria-live="polite">{mensaje}</p>
        <a href="#contacto">Conversemos sobre tu caso</a>
      </div>
      <ul>
        {senales.map((texto, i) => (
          <li key={texto}>
            <label>
              <input
                type="checkbox"
                checked={marcadas.includes(i)}
                onChange={() => setMarcadas(marcadas.includes(i) ? marcadas.filter((m) => m !== i) : [...marcadas, i])}
              />
              <span>{texto}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
