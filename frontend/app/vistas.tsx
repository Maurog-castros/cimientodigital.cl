'use client'

import { useEffect, useState } from 'react'
import s from './vistas.module.css'

const vistas = [
  ['inicio', 'Inicio'],
  ['senales', 'Señales'],
  ['problemas', 'Qué resolvemos'],
  ['servicios', 'Servicios'],
  ['consultas', 'Consultas'],
  ['etapas', 'Planes y precios'],
  ['soporte', 'Soporte evolutivo'],
  ['preguntas', 'Preguntas'],
  ['contacto', 'Contacto'],
]

// Índice lateral para pasar de una sección a otra. Solo se ve en pantallas de escritorio.
export default function Vistas() {
  const [actual, setActual] = useState(0)

  useEffect(() => {
    // La sección actual es la que cruza el centro de la pantalla.
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) setActual(vistas.findIndex(([id]) => id === e.target.id))
    }, { rootMargin: '-50% 0px -50% 0px' })
    for (const [id] of vistas) observador.observe(document.getElementById(id)!)
    return () => observador.disconnect()
  }, [])

  // Con el ajuste de CSS, un giro corto de la rueda vuelve a la misma sección. Aquí cada giro avanza una.
  useEffect(() => {
    const escritorio = matchMedia('(min-width: 861px) and (min-height: 480px)')
    let libre = 0, ultimo = 0, previo = 0
    const girar = (e: WheelEvent) => {
      if (!escritorio.matches || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const cabecera = document.querySelector('header')!.offsetHeight
      const cajas = vistas.map(([id]) => document.getElementById(id)!.getBoundingClientRect())
      const n = Math.max(0, cajas.findLastIndex((c) => c.top <= cabecera + 2))
      const baja = e.deltaY > 0
      const quieta = e.timeStamp >= libre
      // Una sección más alta que la pantalla se recorre con normalidad hasta su borde.
      if (quieta && (baja ? cajas[n].bottom > innerHeight + 2 : cajas[n].top < cabecera - 2)) return
      e.preventDefault()
      // El impulso de un panel táctil va decreciendo: solo cuenta como giro nuevo si hubo pausa o más fuerza.
      const fuerza = Math.abs(e.deltaY)
      const nuevo = e.timeStamp - ultimo > 150 || fuerza > previo * 1.2 || (fuerza >= 100 && fuerza >= previo)
      ultimo = e.timeStamp
      previo = fuerza
      const destino = vistas[n + (baja ? 1 : -1)]
      if (!quieta || !nuevo || !destino) return
      libre = e.timeStamp + 700
      document.getElementById(destino[0])!.scrollIntoView()
    }
    addEventListener('wheel', girar, { passive: false })
    return () => removeEventListener('wheel', girar)
  }, [])

  const flecha = (n: number, texto: string, d: string) => vistas[n]
    ? <a className={s.flecha} href={`#${vistas[n][0]}`} aria-label={`${texto}: ${vistas[n][1]}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></a>
    : <span className={s.flecha} />

  return (
    <nav className={s.indice} aria-label="Secciones">
      {flecha(actual - 1, 'Sección anterior', 'M4 16l8-8 8 8')}
      {vistas.map(([id, nombre], i) => (
        <a key={id} className={s.punto} href={`#${id}`} aria-label={nombre} title={nombre} aria-current={i === actual ? 'true' : undefined}><i /></a>
      ))}
      {flecha(actual + 1, 'Sección siguiente', 'M4 8l8 8 8-8')}
    </nav>
  )
}
