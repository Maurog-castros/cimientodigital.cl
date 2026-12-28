'use client'

import { useEffect, useRef, useState } from 'react'
import s from './cimiento.module.css'

const modulos = [
  ['Inventario', 30, 226],
  ['Contabilidad', 163, 226],
  ['Compras', 30, 168],
  ['Ventas', 163, 168],
] as const

// Avisa si un dibujo está en pantalla; es null hasta que el navegador lo mide.
export function useEnPantalla() {
  const dibujo = useRef<SVGSVGElement>(null)
  const [visible, setVisible] = useState<boolean | null>(null)

  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    observador.observe(dibujo.current!)
    return () => observador.disconnect()
  }, [])

  return [dibujo, visible] as const
}

// Los módulos se arman sobre los datos del cliente y, al salir en vivo, crece el brote del logo.
// Se reproduce una vez cada vez que la sección entra en pantalla.
export default function Cimiento() {
  const [dibujo, visible] = useEnPantalla()

  return (
    <svg ref={dibujo} className={`${s.cimiento} ${visible === null ? '' : visible ? s.armar : s.espera}`} viewBox="0 0 320 340" role="img" aria-label="Compras, Ventas, Inventario y Contabilidad se arman sobre tus datos hasta el Go-Live">
      <g className={s.base}><rect x="14" y="284" width="292" height="46" rx="6" /><text x="160" y="313">Tus datos</text></g>
      {modulos.map(([nombre, x, y]) => (
        <g key={nombre} className={s.bloque}><rect x={x} y={y} width="127" height="52" rx="4" /><text x={x + 63.5} y={y + 32}>{nombre}</text></g>
      ))}
      <path className={s.tallo} pathLength="1" d="M160 168V84" />
      <path className={s.hojaIzquierda} d="M160 104C118 106 98 84 96 50C134 50 158 68 160 104Z" />
      <path className={s.hojaDerecha} d="M160 90C162 50 186 28 226 26C226 64 202 90 160 90Z" />
      <g className={s.vivo}><rect x="196" y="112" width="96" height="34" rx="17" /><text x="244" y="134">Go-Live</text></g>
    </svg>
  )
}
