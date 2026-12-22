// Escena 3D de la portada: los mismos 86 papeles se reordenan para formar cada lámina.
import type { Documento } from './documentos'

type Vec3 = [number, number, number]
// x, y, z, giro x, giro y, giro z, ancho, alto, curva, tinte, opacidad
type Pose = number[]
type Formacion = {
  // Ancho y alto que ocupa, en unidades de la escena.
  caja: [number, number]
  giro: [number, number]
  niebla: number
  fondo: Vec3
  // Fondo en modo oscuro; debe coincidir con slider.module.css.
  noche: Vec3
  // Color de los papeles destacados.
  tinte: Vec3
  papel: (i: number, t: number) => { doc?: Documento; pose: Pose }
}

const TOTAL = 86
const PI = Math.PI
const DISTANCIA = 11

const medidas: Record<Documento, [number, number]> = {
  factura: [110, 140], pedido: [150, 74], planilla: [160, 106], correo: [140, 92], boleta: [74, 142], nota: [100, 100], certificado: [160, 120],
}
const tipos = Object.keys(medidas) as Documento[]
// El certificado aparece solo en su lámina, no entre los papeles sueltos.
const sueltos = tipos.filter((t) => t !== 'certificado')
const tipoDe = (i: number) => sueltos[i % sueltos.length]
const azar = (i: number, k: number) => {
  const n = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
  return n - Math.floor(n)
}
const mezclar = (a: number, b: number, k: number) => a + (b - a) * k
const limitar = (n: number) => Math.min(1, Math.max(0, n))
const rgb = (hex: string): Vec3 => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255) as Vec3
const MORADO = rgb('#8f6cc6')
const DURAZNO = rgb('#ffc095')

const remolino: Formacion = {
  caja: [6.6, 7.6],
  giro: [0.2, 0],
  niebla: 0.13,
  fondo: rgb('#cbb8e8'),
  noche: rgb('#4b3d6b'),
  tinte: MORADO,
  papel: (i, t) => {
    const altura = azar(i, 1)
    const radio = 0.5 + altura * 2.3 + azar(i, 2) * 1.2
    const angulo = azar(i, 3) * PI * 2 + t * (0.75 - altura * 0.4)
    const [w, h] = medidas[tipoDe(i)]
    const escala = 0.0068 + azar(i, 4) * 0.0035
    return {
      pose: [
        Math.cos(angulo) * radio, (altura - 0.5) * 6.2 + Math.sin(t * 0.7 + i) * 0.15, Math.sin(angulo) * radio,
        Math.sin(t * 0.5 + i) * 0.7, Math.sin(t * 0.4 + i * 2.1) * 0.9, (azar(i, 5) - 0.5) * 1.6 + Math.sin(t * 0.3 + i) * 0.3,
        w * escala, h * escala, 0.1 + azar(i, 6) * 0.16, 0, 1,
      ],
    }
  },
}

// Catorce bloques, uno por módulo, forman el cimiento que sostiene el certificado.
const HILADAS = [5, 5, 4]
const cimiento: Formacion = {
  caja: [6.3, 5.9],
  giro: [0.24, -0.42],
  niebla: 0.02,
  fondo: rgb('#fde3cf'),
  noche: rgb('#54405a'),
  tinte: MORADO,
  papel: (i, t) => {
    if (i > 83) {
      return {
        doc: 'certificado',
        pose: [0, 1.62 + Math.sin(t * 1.2) * 0.07, 0, 0, Math.sin(t * 0.6) * 0.16, 0, 3.1, 2.33, 0.02, 0, i > 84 ? 1 : 0],
      }
    }
    let lugar = Math.floor(i / 6)
    const bloque = lugar
    let hilada = 0
    while (lugar >= HILADAS[hilada]) lugar -= HILADAS[hilada++]
    const x = (lugar - (HILADAS[hilada] - 1) / 2) * 1.06
    const y = -2.3 + hilada * 0.96
    const [m, a] = [0.5, 0.45] // mitad del ancho y del alto
    const destacado = bloque % 4 === 1 ? 1 : 0
    const caras: Pose[] = [
      [x, y, m, 0, 0, 0, 1, 0.9, 0, destacado, 1],
      [x, y, -m, 0, PI, 0, 1, 0.9, 0, destacado, 1],
      [x - m, y, 0, 0, -PI / 2, 0, 1, 0.9, 0, destacado, 1],
      [x + m, y, 0, 0, PI / 2, 0, 1, 0.9, 0, destacado, 1],
      // La cara superior muestra el reverso liso.
      [x, y + a, 0, PI / 2, 0, 0, 1, 1, 0, destacado, 1],
      [x, y - a, 0, -PI / 2, 0, 0, 1, 1, 0, destacado, 1],
    ]
    return { doc: (['nota', 'planilla', 'factura', 'correo'] as const)[bloque % 4], pose: caras[i % 6] }
  },
}

// 85 planillas auditadas; 94 % equivale a 80 con errores.
const SANAS = [12, 31, 48, 59, 76]
const muro: Formacion = {
  caja: [6.6, 4.9],
  giro: [0.08, -0.5],
  niebla: 0.05,
  fondo: rgb('#3d3453'),
  noche: rgb('#2e2740'),
  tinte: DURAZNO,
  papel: (i, t) => {
    const col = i % 5
    const fila = Math.floor(i / 5)
    // El muro tiene 17 columnas y 5 filas.
    const x = (fila - 8) * 0.47
    const y = (2 - col) * 0.98
    const sana = SANAS.includes(i)
    const onda = Math.sin(t * 1.1 + x * 0.9 + y * 0.5) * 0.16
    return {
      doc: 'planilla',
      pose: [x, y, sana ? 0.75 : onda, 0, sana ? 0.3 : 0, 0, sana ? 0.72 : 0.43, sana ? 1.1 : 0.9, 0.03, sana ? 0 : 1, i < 85 ? 1 : 0],
    }
  },
}

// Diez pymes: siete armadas con sus papeles y tres con los papeles todavía sueltos.
const pymes: Formacion = {
  caja: [7.7, 3.9],
  giro: [0.5, -0.32],
  niebla: 0.02,
  fondo: rgb('#fde3cf'),
  noche: rgb('#54405a'),
  tinte: MORADO,
  papel: (i, t) => {
    const casa = Math.floor(i / 6)
    const parte = i % 6
    if (casa > 9) return { pose: [0, -1, -3, 0, 0, 0, 0.1, 0.1, 0, 0, 0] }
    const x = ((casa % 5) - 2) * 1.42 + 0.15
    const z = casa < 5 ? -1.35 : 1.35
    const piso = -0.7
    if (casa > 6) {
      return {
        pose: [
          x + (azar(i, 1) - 0.5) * 0.65, piso + parte * 0.02, z + (azar(i, 2) - 0.5) * 0.9,
          -PI / 2, 0, azar(i, 3) * PI, 0.5, 0.62, 0.03, 0, 1,
        ],
      }
    }
    const a = 1.08 // ancho, alto de muro y fondo de cada local
    const m = 0.86
    const f = 0.9
    const salto = Math.max(0, Math.sin(t * 1.6 - casa * 0.7)) ** 6 * 0.14
    const y = piso + m / 2 + salto
    const alero = 0.68
    // Los techos muestran el reverso liso de la hoja.
    const poses: Pose[] = [
      [x, y, z + f / 2, 0, 0, 0, a, m, 0, 0, 1],
      [x, y, z - f / 2, 0, PI, 0, a, m, 0, 0, 1],
      [x - a / 2, y, z, 0, -PI / 2, 0, f, m, 0, 0, 1],
      [x + a / 2, y, z, 0, PI / 2, 0, f, m, 0, 0, 1],
      [x, y + m / 2 + 0.19, z + f * 0.29, PI - 0.95, 0, 0, a * 1.16, alero, 0, 1, 1],
      [x, y + m / 2 + 0.19, z - f * 0.29, 0.95, 0, 0, a * 1.16, alero, 0, 1, 1],
    ]
    return { doc: parte > 3 ? 'nota' : 'factura', pose: poses[parte] }
  },
}

// 40 hojas contra 46: exactamente 15 % más. Ambas pilas quedan a la misma distancia para no exagerar la diferencia.
const pilas: Formacion = {
  caja: [5, 5],
  giro: [0.3, -0.42],
  niebla: 0.02,
  fondo: rgb('#3d3453'),
  noche: rgb('#2e2740'),
  tinte: DURAZNO,
  papel: (i) => {
    const conIA = i >= 40
    const n = conIA ? i - 40 : i
    const x = conIA ? 1.5 : -1.5
    return {
      doc: 'factura',
      pose: [
        x + (azar(i, 1) - 0.5) * 0.1, -2.1 + n * 0.09, x * Math.tan(-0.42) + (azar(i, 2) - 0.5) * 0.1,
        // Solo la hoja de arriba muestra su cara impresa.
        i === 39 || i === 85 ? -PI / 2 : PI / 2, 0, (azar(i, 3) - 0.5) * 0.14, 1.6, 2, 0, conIA ? 1 : 0, 1,
      ],
    }
  },
}

// Una fila ordenada que avanza: el papel de adelante espera y sale cuando alguien decide.
const fila: Formacion = {
  caja: [5.4, 4.5],
  giro: [0.16, -0.55],
  niebla: 0.075,
  fondo: rgb('#fde3cf'),
  noche: rgb('#54405a'),
  tinte: MORADO,
  papel: (i, t) => {
    const paso = t * 0.55
    const avance = Math.floor(paso) + limitar((paso % 1) * 2.2 - 1.2) ** 2
    const lugar = (((i - avance) % TOTAL) + TOTAL) % TOTAL
    const sale = lugar > TOTAL - 1 ? TOTAL - lugar : 0
    const p = sale ? 1 - sale : lugar
    const fuera = sale ? 1 - sale : 0
    const k = sale ? 1 - fuera : 0
    const doc = (['factura', 'planilla', 'boleta'] as const)[i % 3]
    const [w, h] = [[2.5, 3.2], [3.1, 2.05], [1.7, 3.26]][i % 3]
    const y = h / 2 - 1.7
    return {
      doc,
      pose: sale
        ? [k * 0.3, y + k * 3.4, 2.3 + k * 0.4, -k * 0.5, 0, k * 0.2, w, h, k * 0.15, 0, 1 - k]
        : [0, y, 2.3 - p * 0.62, 0, 0, 0, w, h, 0, 0, limitar((24 - p) / 6)],
    }
  },
}

export const formaciones = { remolino, cimiento, muro, pymes, pilas, fila }
export type NombreFormacion = keyof typeof formaciones

const VERTICES = `#version 300 es
in vec2 a;
uniform mat3 giro; uniform vec3 lugar; uniform vec3 forma; uniform vec4 vista;
out vec2 uv; out float luz;
void main() {
  vec3 p = giro * vec3(a * forma.xy, forma.z * forma.x * (4. * a.x * a.x - .33)) + lugar;
  vec3 n = normalize(giro * vec3(-8. * forma.z * a.x, 0., 1.));
  luz = dot(n, normalize(vec3(-.35, .75, .8)));
  uv = vec2(a.x + .5, .5 - a.y);
  float w = (${DISTANCIA}. - p.z) / ${DISTANCIA}.;
  gl_Position = vec4(p.xy * vista.xy + vista.zw * w, 0., w);
}`
const FRAGMENTOS = `#version 300 es
precision mediump float;
in vec2 uv; in float luz;
uniform sampler2D ta, tb; uniform vec4 ajuste; uniform vec3 fondo, tinte;
out vec4 color;
void main() {
  vec4 c = mix(texture(ta, uv), texture(tb, uv), ajuste.x);
  float l = luz;
  if (!gl_FrontFacing) { c.rgb = vec3(.95, .93, .9) * c.a; l = -l; }
  float brillo = dot(c.rgb, vec3(.3, .59, .11));
  c.rgb = mix(c.rgb, tinte * (.3 * c.a + .7 * brillo), ajuste.y);
  // Borde apenas más oscuro para distinguir hojas apiladas.
  vec2 b = min(uv, 1. - uv);
  c.rgb *= (.72 + .34 * clamp(l, 0., 1.)) * (.84 + .16 * smoothstep(0., .035, min(b.x, b.y)));
  c.rgb = mix(c.rgb, fondo * c.a, ajuste.z);
  color = c * ajuste.w;
}`

const rotacion = ([x, y, z]: number[]) => {
  const [a, b, c, d, e, f] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)]
  // Ry · Rx · Rz, por filas.
  return [c * e + d * b * f, -c * f + d * b * e, d * a, a * f, a * e, -b, -d * e + c * b * f, d * f + c * b * e, c * a]
}
const camara = (pitch: number, yaw: number) => {
  const [a, b, c, d] = [Math.cos(pitch), Math.sin(pitch), Math.cos(yaw), Math.sin(yaw)]
  // Rx · Ry, por filas.
  return [c, 0, d, b * d, a, -b * c, -a * d, b, a * c]
}
const aplicar = (m: number[], x: number, y: number, z: number): Vec3 =>
  [0, 3, 6].map((f) => m[f] * x + m[f + 1] * y + m[f + 2] * z) as Vec3
const multiplicar = (m: number[], n: number[]) =>
  [0, 3, 6].flatMap((f) => [0, 1, 2].map((c) => m[f] * n[c] + m[f + 1] * n[c + 3] + m[f + 2] * n[c + 6]))

function programa(gl: WebGL2RenderingContext) {
  const p = gl.createProgram()
  for (const [tipo, codigo] of [[gl.VERTEX_SHADER, VERTICES], [gl.FRAGMENT_SHADER, FRAGMENTOS]] as const) {
    const sh = gl.createShader(tipo)!
    gl.shaderSource(sh, codigo)
    gl.compileShader(sh)
    gl.attachShader(p, sh)
  }
  gl.linkProgram(p)
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null
}

// Convierte cada dibujo SVG en una textura.
async function textura(gl: WebGL2RenderingContext, svg: SVGElement, [w, h]: [number, number]) {
  const copia = svg.cloneNode(true) as SVGElement
  const escala = 512 / Math.max(w, h)
  copia.setAttribute('width', String(w * escala))
  copia.setAttribute('height', String(h * escala))
  copia.setAttribute('font-family', 'Arial, sans-serif')
  const img = new Image()
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copia))
  await img.decode()
  const lienzo = document.createElement('canvas')
  lienzo.width = lienzo.height = 512
  // Un margen transparente suaviza los bordes de cada papel.
  lienzo.getContext('2d')!.drawImage(img, 2, 2, 508, 508)
  const tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, lienzo)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  for (const eje of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, eje, gl.CLAMP_TO_EDGE)
  const af = gl.getExtension('EXT_texture_filter_anisotropic')
  if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 4)
  return tex
}

export type Escena = { formar: (n: NombreFormacion) => void; detener: (si: boolean) => void; animar: () => void; cerrar: () => void }

export function montarEscena(canvas: HTMLCanvasElement, zona: HTMLElement, dibujos: Record<Documento, SVGElement>, inicial: NombreFormacion): Escena | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true })
  const prog = gl && programa(gl)
  if (!gl || !prog) return null
  let reducido = matchMedia('(prefers-reduced-motion: reduce)').matches

  // Malla de 10 × 1 para que el papel se curve.
  const malla: number[] = []
  for (let k = 0; k <= 10; k++) malla.push(k / 10 - 0.5, -0.5, k / 10 - 0.5, 0.5)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(malla), gl.STATIC_DRAW)
  gl.useProgram(prog)
  const a = gl.getAttribLocation(prog, 'a')
  gl.enableVertexAttribArray(a)
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  // La tira de triángulos parte de abajo hacia arriba: su frente queda en sentido horario.
  gl.frontFace(gl.CW)
  const u = Object.fromEntries(['giro', 'lugar', 'forma', 'vista', 'ta', 'tb', 'ajuste', 'fondo', 'tinte'].map((n) => [n, gl.getUniformLocation(prog, n)]))
  gl.uniform1i(u.ta, 0)
  gl.uniform1i(u.tb, 1)

  let texturas: Record<Documento, WebGLTexture> | null = null
  let meta = formaciones[inicial]
  let cambio = 0
  let reloj = 2
  let previo = 0
  let cuadro = 0
  let visible = true
  const esNoche = () => document.documentElement.dataset.tema === 'oscuro'
  let quieto = reducido
  let cerrado = false
  // Los papeles entran desde el fondo de la escena.
  let desde: { doc: Documento; pose: Pose }[] = Array.from({ length: TOTAL }, (_, i) => ({
    doc: tipoDe(i), pose: [(azar(i, 1) - 0.5) * 2, -5, -6, 3, i, 2, 0.3, 0.3, 0.2, 0, 0],
  }))
  let actuales = desde
  let giroDesde = meta.giro
  let giro: [number, number] = [...meta.giro]
  let nieblaDesde = meta.niebla
  let niebla = meta.niebla
  let fondoDesde = meta.fondo
  let fondo = meta.fondo
  let tinteDesde = meta.tinte
  let tinte = meta.tinte
  // Centro y escala de la escena en pantalla.
  let marcoDesde: Vec3 | null = null
  let marco: Vec3 | null = null
  const puntero = { x: 0, y: 0, sx: 0, sy: 0 }

  const duracion = 1.15
  const suave = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2)

  function dibujar(ms: number) {
    cuadro = 0
    const s = ms / 1000
    const dt = Math.min(0.05, s - previo)
    previo = s
    if (!quieto) reloj += dt
    if (!cambio) cambio = s
    const pasado = reducido ? 99 : s - cambio
    if (gl!.isContextLost() || !texturas) return

    const g = suave(limitar(pasado / duracion))
    giro = [mezclar(giroDesde[0], meta.giro[0], g), mezclar(giroDesde[1], meta.giro[1], g)]
    niebla = mezclar(nieblaDesde, meta.niebla, g)
    fondo = (esNoche() ? meta.noche : meta.fondo).map((c, k) => mezclar(fondoDesde[k], c, limitar(pasado / 0.7))) as Vec3
    tinte = (esNoche() ? DURAZNO : meta.tinte).map((c, k) => mezclar(tinteDesde[k], c, limitar(pasado / 0.7))) as Vec3
    puntero.sx += (puntero.x - puntero.sx) * 0.06
    puntero.sy += (puntero.y - puntero.sy) * 0.06
    const cam = camara(giro[0] + puntero.sy * 0.12, giro[1] + puntero.sx * 0.22)

    const dpr = Math.min(devicePixelRatio, 2)
    const [W, H] = [canvas.clientWidth, canvas.clientHeight]
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
    }
    const destino: Vec3 = [
      zona.offsetLeft + zona.clientWidth / 2,
      zona.offsetTop + zona.clientHeight / 2,
      Math.min(zona.clientWidth / meta.caja[0], zona.clientHeight / meta.caja[1]),
    ]
    marco = destino.map((v, j) => mezclar(marcoDesde?.[j] ?? v, v, g)) as Vec3
    const [cx, cy, k] = marco
    gl!.viewport(0, 0, canvas.width, canvas.height)
    gl!.clear(gl!.COLOR_BUFFER_BIT)
    gl!.uniform4f(u.vista, (2 * k) / W, (2 * k) / H, (2 * cx) / W - 1, 1 - (2 * cy) / H)
    gl!.uniform3fv(u.fondo, fondo)
    gl!.uniform3fv(u.tinte, tinte)

    actuales = desde.map((d, i) => {
      const e = suave(limitar((pasado - azar(i, 9) * 0.45) / duracion))
      const m = meta.papel(i, reloj)
      if (e >= 1) return { doc: m.doc ?? tipoDe(i), pose: m.pose }
      const arco = Math.sin(e * PI)
      const pose = m.pose.map((v, j) => mezclar(d.pose[j], v, e))
      pose[1] += arco * (azar(i, 7) - 0.35) * 1.6
      pose[2] += arco * azar(i, 8) * 2.4
      pose[4] += arco * (azar(i, 6) - 0.5) * 3
      pose[8] += arco * 0.18
      return { doc: m.doc ?? tipoDe(i), pose, antes: d.doc, e }
    })
    actuales
      .map((p) => ({ ...p, en: aplicar(cam, p.pose[0], p.pose[1], p.pose[2]) }) as typeof p & { en: Vec3; antes?: Documento; e?: number })
      .filter((p) => p.pose[10] > 0.01)
      .sort((p, q) => p.en[2] - q.en[2])
      .forEach(({ pose, en, doc, antes, e }) => {
        gl!.activeTexture(gl!.TEXTURE0)
        gl!.bindTexture(gl!.TEXTURE_2D, texturas![antes ?? doc])
        gl!.activeTexture(gl!.TEXTURE1)
        gl!.bindTexture(gl!.TEXTURE_2D, texturas![doc])
        gl!.uniformMatrix3fv(u.giro, true, multiplicar(cam, rotacion(pose.slice(3, 6))))
        gl!.uniform3fv(u.lugar, en)
        gl!.uniform3f(u.forma, pose[6], pose[7], pose[8])
        gl!.uniform4f(u.ajuste, e ?? 1, pose[9], limitar((1 - en[2]) * niebla), pose[10])
        gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, malla.length / 2)
      })
    canvas.dataset.lista = ''

    const siguePuntero = Math.abs(puntero.x - puntero.sx) + Math.abs(puntero.y - puntero.sy) > 0.002
    if (!quieto || pasado < duracion + 0.5 || siguePuntero) pedir()
  }
  const pedir = () => { if (!cuadro && visible && !cerrado) cuadro = requestAnimationFrame(dibujar) }

  const mover = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || reducido) return
    puntero.x = (e.clientX / innerWidth) * 2 - 1
    puntero.y = (e.clientY / innerHeight) * 2 - 1
    pedir()
  }
  addEventListener('pointermove', mover, { passive: true })
  const tamano = new ResizeObserver(pedir)
  tamano.observe(canvas)
  // Fuera de pantalla no se dibuja nada.
  const vista = new IntersectionObserver(([e]) => { visible = e.isIntersecting; pedir() })
  vista.observe(canvas)
  // Al cambiar de tema hay que redibujar aunque la escena esté en pausa.
  const tema = new MutationObserver(pedir)
  tema.observe(document.documentElement, { attributeFilter: ['data-tema'] })

  Promise.all(tipos.map(async (t) => [t, await textura(gl, dibujos[t], medidas[t])] as const))
    .then((pares) => { texturas = Object.fromEntries(pares) as Record<Documento, WebGLTexture>; cambio = 0; pedir() })
    .catch(() => { /* Sin texturas queda el texto sobre el color de fondo. */ })

  return {
    formar(n) {
      if (formaciones[n] === meta) return
      desde = actuales.map(({ doc, pose }) => ({ doc, pose }))
      giroDesde = giro
      nieblaDesde = niebla
      fondoDesde = fondo
      tinteDesde = tinte
      marcoDesde = marco
      meta = formaciones[n]
      cambio = 0
      pedir()
    },
    detener(si) { quieto = si || reducido; pedir() },
    // La persona pidió ver el movimiento aunque su sistema lo reduzca.
    animar() { reducido = false; quieto = false; pedir() },
    cerrar() {
      cerrado = true
      cancelAnimationFrame(cuadro)
      removeEventListener('pointermove', mover)
      tamano.disconnect()
      vista.disconnect()
      tema.disconnect()
      if (texturas) Object.values(texturas).forEach((t) => gl.deleteTexture(t))
      gl.deleteProgram(prog)
    },
  }
}
