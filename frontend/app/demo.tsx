'use client'

import { useState } from 'react'
import { documentos, type Documento } from './documentos'
import s from './demo.module.css'

type Caso = {
  doc: Documento
  titulo: string
  origen: string
  leido: [string, string, boolean?][]
  hallazgo: string
  comparacion: [string, string][]
  opciones: { boton: string; resultado: string }[]
}

const casos: Caso[] = [
  {
    doc: 'factura',
    titulo: 'Factura 4821',
    origen: 'Llega por correo',
    leido: [['Proveedor', 'Distribuidora Ejemplo'], ['Cajas', '120'], ['Precio por caja', '$9.800', true], ['Neto', '$1.176.000'], ['IVA 19 %', '$223.440'], ['Total', '$1.399.440']],
    hallazgo: 'El precio no coincide con tu orden de compra.',
    comparacion: [['Orden de compra', '$8.900 por caja'], ['Factura', '$9.800 por caja'], ['Diferencia con IVA', '$128.520']],
    opciones: [
      { boton: 'Pedir nota de crédito', resultado: 'Borrador de correo listo para pedir la nota de crédito. La factura queda en espera.' },
      { boton: 'Aceptar el precio', resultado: 'Precio nuevo aceptado. La factura queda lista para contabilizar por $1.399.440.' },
    ],
  },
  {
    doc: 'pedido',
    titulo: 'Pedido de cajas',
    origen: 'Llega por WhatsApp',
    leido: [['Cliente', 'Almacén Ejemplo'], ['Producto', 'Caja grande'], ['Cantidad', '40', true], ['Entrega', 'Mañana']],
    hallazgo: 'No hay stock suficiente para todo el pedido.',
    comparacion: [['Pide', '40 cajas'], ['Disponible', '25 cajas'], ['Faltan', '15 cajas']],
    opciones: [
      { boton: 'Ofrecer 25 mañana', resultado: 'Respuesta lista para enviar: 25 cajas mañana y 15 por confirmar.' },
      { boton: 'Pasar a ventas', resultado: 'Pedido asignado a ventas con el mensaje original y el stock disponible.' },
    ],
  },
  {
    doc: 'planilla',
    titulo: 'Reporte de noviembre',
    origen: 'Llega en dos planillas',
    leido: [['Área', 'Ventas y Finanzas'], ['Período', 'Noviembre'], ['Total de ventas', '$18.420.000', true]],
    hallazgo: 'Las dos áreas informan ventas distintas.',
    comparacion: [['Planilla de Ventas', '$18.420.000'], ['Planilla de Finanzas', '$17.930.000'], ['Diferencia', '$490.000']],
    opciones: [
      { boton: 'Usar la de Finanzas', resultado: 'Reporte armado con $17.930.000 y una nota que explica la diferencia.' },
      { boton: 'Pedir revisión', resultado: 'Consulta enviada a ambas áreas. El reporte queda como borrador.' },
    ],
  },
]

export default function Demo() {
  const [actual, setActual] = useState(0)
  const [decisiones, setDecisiones] = useState<Record<number, number | undefined>>({})
  const caso = casos[actual]
  const elegida = decisiones[actual]

  return (
    <figure className={s.demo}>
      <div className={s.ventana}>
        <div className={s.bandeja} role="group" aria-label="Elige un ejemplo">
          {casos.map((c, i) => (
            <button key={c.doc} type="button" aria-pressed={i === actual} onClick={() => setActual(i)}>
              <strong>{c.titulo}</strong>
              <span>{decisiones[i] === undefined ? c.origen : 'Resuelto'}</span>
            </button>
          ))}
        </div>
        <div key={actual} className={s.llega}>
          <h3>{caso.origen}</h3>
          <div className={s.lectura}>
            <div className={s.papel} aria-hidden="true">{documentos[caso.doc]}<i /></div>
            <dl>{caso.leido.map(([k, v, duda]) => <div key={k}><dt>{k}</dt><dd className={duda ? s.duda : undefined}>{v}</dd></div>)}</dl>
          </div>
        </div>
        <div className={s.queda}>
          <h3>Queda por decidir</h3>
          <p className={s.hallazgo}>{caso.hallazgo}</p>
          <dl>{caso.comparacion.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className={s.acciones}>
            {caso.opciones.map((o, i) => (
              <button key={o.boton} type="button" aria-pressed={elegida === i} onClick={() => setDecisiones({ ...decisiones, [actual]: elegida === i ? undefined : i })}>{o.boton}</button>
            ))}
          </div>
          <p className={s.resultado} aria-live="polite">{elegida !== undefined && caso.opciones[elegida].resultado}</p>
        </div>
      </div>
      <figcaption>Ejemplo con datos ficticios. Prueba los botones: el sistema compara, una persona decide.</figcaption>
    </figure>
  )
}
