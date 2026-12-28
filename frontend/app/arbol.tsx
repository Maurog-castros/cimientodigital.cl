'use client'

import { useEnPantalla } from './cimiento'
import s from './arbol.module.css'

const IZQUIERDA = 'M160 0C118 2 98 -20 96 -54C134 -54 158 -36 160 0Z'
const DERECHA = 'M160 0C162 -40 186 -62 226 -64C226 -26 202 0 160 0Z'
// Altura de cada hoja en el tronco, de abajo hacia arriba.
const ramas = [
  { y: 300, texto: 'Soporte' },
  { y: 245, texto: 'Capacitación' },
  { y: 190, texto: 'Mejoras' },
  { y: 135, texto: 'Desarrollos' },
  { y: 86 },
  { y: 72 },
]

// El brote del Go-Live sigue creciendo: cada servicio agrega una hoja.
export default function Arbol() {
  const [dibujo, visible] = useEnPantalla()

  return (
    <svg ref={dibujo} className={`${s.arbol} ${visible === null ? '' : visible ? s.crecer : s.espera}`} viewBox="0 0 320 396" role="img" aria-label="Un árbol crece sobre tu Odoo con soporte, capacitación, mejoras y desarrollos">
      <path className={s.tronco} pathLength="1" d="M160 346V66" />
      {ramas.map(({ y, texto }, i) => {
        const retraso = { animationDelay: `${0.5 + i * 0.45}s` }
        const [x, ancho] = i % 2 ? [262, 116] : [52, 92]
        return (
          <g key={y} transform={`translate(0 ${y})`}>
            <path className={`${s.hoja} ${i % 2 ? s.durazno : s.lila}`} style={retraso} d={i % 2 ? DERECHA : IZQUIERDA} />
            {texto && <g className={s.rotulo} style={{ ...retraso, transformOrigin: `${x}px -4px` }}><rect x={x - ancho / 2} y="-20" width={ancho} height="32" rx="16" /><text x={x} y="1">{texto}</text></g>}
          </g>
        )
      })}
      <g className={s.base}><rect x="14" y="342" width="292" height="46" rx="6" /><text x="160" y="371">Tu Odoo</text></g>
    </svg>
  )
}
