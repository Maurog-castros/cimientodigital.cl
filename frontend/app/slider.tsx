'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { documentos, type Documento } from './documentos'
import { montarEscena, type Escena, type NombreFormacion } from './escena'
import s from './slider.module.css'

type Lamina = {
  nombre: string
  tono: string
  forma: NombreFormacion
  titular?: ReactNode
  cifra?: string
  texto?: string
  clave?: ReactNode
  fuente?: string
  url?: string
}

const laminas: Lamina[] = [
  {
    nombre: 'Toda tu empresa en un solo ERP',
    tono: s.lila,
    forma: 'remolino',
    titular: <h1 className={s.titular}>Toda tu empresa en un solo ERP.</h1>,
    texto: 'Facturas, pedidos, boletas y correos dejan de dar vueltas: en Odoo todo queda conectado.',
  },
  {
    nombre: 'Especialistas en Odoo',
    tono: s.durazno,
    forma: 'cimiento',
    titular: <p className={s.titular}>Tu Odoo, sobre <em>base firme.</em></p>,
    texto: 'Somos especialistas en implementarlo y nuestras certificaciones oficiales nos respaldan.',
  },
  {
    nombre: 'Adiós a las planillas',
    tono: s.ciruela,
    forma: 'muro',
    titular: <p className={s.titular}>Cada planilla es <em>un error esperando.</em></p>,
    texto: 'En Odoo cada dato se ingresa una vez y llega solo a ventas, inventario y contabilidad.',
  },
  {
    nombre: 'Odoo módulo a módulo',
    tono: s.durazno,
    forma: 'pymes',
    titular: <p className={s.titular}>Ordenamos tu empresa, <em>módulo a módulo.</em></p>,
    texto: 'Partimos por lo que más te urge y sumamos compras, inventario o RR.\u00a0HH. cuando lo necesites.',
  },
  {
    nombre: 'Facturación electrónica',
    tono: s.ciruela,
    forma: 'pilas',
    titular: <p className={s.titular}>Factura más, <em>en menos tiempo.</em></p>,
    texto: 'Odoo emite facturas y boletas electrónicas para el SII directo desde la venta, sin digitar dos veces.',
  },
  {
    nombre: 'Cobranza en orden',
    tono: s.durazno,
    forma: 'fila',
    titular: <p className={s.titular}>Odoo ordena. <em>Tu equipo decide.</em></p>,
    texto: 'Cada documento espera su turno: tu equipo revisa, aprueba y Odoo lo envía y registra.',
  },
]

export default function Slider() {
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [quieto, setQuieto] = useState(false)
  const [animado, setAnimado] = useState(false)
  const [retenido, setRetenido] = useState(false)
  const inicio = useRef({ x: 0, y: 0 })
  const canvas = useRef<HTMLCanvasElement>(null)
  const zona = useRef<HTMLDivElement>(null)
  const textos = useRef<HTMLDivElement>(null)
  const dibujos = useRef<HTMLDivElement>(null)
  const escena = useRef<Escena | null>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPausado(true)
    const svgs = Object.fromEntries(
      Object.keys(documentos).map((d, i) => [d, dibujos.current!.children[i]]),
    ) as unknown as Record<Documento, SVGElement>
    escena.current = montarEscena(canvas.current!, zona.current!, svgs, laminas[0].forma)
    return () => escena.current?.cerrar()
  }, [])
  useEffect(() => {
    // En pantallas angostas la escena parte donde termina el texto de cada lámina.
    const medir = () => zona.current!.style.setProperty('--tope', `${textos.current!.children[actual].clientHeight}px`)
    medir()
    escena.current?.formar(laminas[actual].forma)
    const cambios = new ResizeObserver(medir)
    cambios.observe(textos.current!.children[actual])
    return () => cambios.disconnect()
  }, [actual])
  useEffect(() => { escena.current?.detener(quieto) }, [quieto])

  const ir = (n: number) => setActual((n + laminas.length) % laminas.length)
  // Avanza cada 7 segundos, salvo en pausa o mientras se usan los controles o la fuente.
  useEffect(() => {
    if (pausado || retenido) return
    const t = setTimeout(() => ir(actual + 1), 7000)
    return () => clearTimeout(t)
  }, [actual, pausado, retenido])

  // Si la persona elige una lámina, la rotación se detiene para que pueda leerla.
  const elegir = (n: number) => { setPausado(true); ir(n) }
  // El botón de pausa detiene también el movimiento de los papeles.
  // Reanudar lo activa incluso si el sistema pide movimiento reducido.
  const alternar = () => {
    if (pausado) { setAnimado(true); escena.current?.animar() }
    setQuieto(!pausado)
    setPausado(!pausado)
  }

  return (
    <section
      id="inicio"
      className={`${s.slider} ${laminas[actual].tono} ${pausado || retenido ? s.pausado : ''} ${animado ? s.animado : ''}`}
      aria-roledescription="carrusel"
      aria-label="Odoo para tu empresa"
      onPointerOver={(e) => setRetenido(e.pointerType === 'mouse' && !!(e.target as Element).closest('[data-retiene]'))}
      onPointerLeave={() => setRetenido(false)}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setRetenido(true) }}
      onBlur={() => setRetenido(false)}
      onTouchStart={(e) => { inicio.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - inicio.current.x
        const dy = e.changedTouches[0].clientY - inicio.current.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) elegir(actual + (dx < 0 ? 1 : -1))
      }}
    >
      <canvas ref={canvas} className={s.lienzo} aria-hidden="true" />
      <div ref={dibujos} hidden>{Object.entries(documentos).map(([d, svg]) => <svg key={d} {...svg.props} />)}</div>

      <div ref={textos} className={s.laminas} aria-live={pausado ? 'polite' : 'off'}>
        {laminas.map((l, i) => (
          <div
            key={l.nombre}
            role="group"
            aria-roledescription="lámina"
            aria-label={`${i + 1} de ${laminas.length}: ${l.nombre}`}
            className={`${s.lamina} ${i === actual ? s.activa : ''}`}
          >
            {l.titular}
            {l.cifra && <p className={s.cifra}><span>{l.cifra}</span></p>}
            <p className={s.texto}>{l.texto}</p>
            {l.clave && <p className={s.clave}>{l.clave}</p>}
            {l.url && <a data-retiene className={s.fuente} href={l.url} target="_blank" rel="noopener">Fuente: {l.fuente}</a>}
          </div>
        ))}
      </div>
      <div ref={zona} className={s.zona} aria-hidden="true" />

      <div className={s.pie}>
        <a data-retiene className={s.accion} href="/contacto/">Cuéntanos qué tarea te quita tiempo</a>
        <div data-retiene className={s.controles}>
          <button type="button" className={s.icono} aria-label={pausado ? 'Reanudar rotación' : 'Pausar rotación'} onClick={alternar}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={pausado ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} /></svg>
          </button>
          <div className={s.pasos}>
            {laminas.map((l, i) => (
              <button key={l.nombre} type="button" aria-label={`Ver lámina ${i + 1}: ${l.nombre}`} aria-current={i === actual} onClick={() => elegir(i)}>
                <i><b /></i>
              </button>
            ))}
          </div>
          <button type="button" className={s.icono} aria-label="Lámina anterior" onClick={() => elegir(actual - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path className={s.trazo} d="M15 4l-8 8 8 8" /></svg>
          </button>
          <button type="button" className={s.icono} aria-label="Lámina siguiente" onClick={() => elegir(actual + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path className={s.trazo} d="M9 4l8 8-8 8" /></svg>
          </button>
        </div>
      </div>
    </section>
  )
}
