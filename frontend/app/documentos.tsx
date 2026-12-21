// Dibujos de los papeles y mensajes que llegan a una empresa.
const lineas = (xs: [number, number, number][], color = '#c9c5bf') =>
  xs.map(([x, y, w]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height="4" fill={color} />)

export const documentos = {
  factura: (
    <svg viewBox="0 0 110 140">
      <path d="M0 0h88l22 22v118H0z" fill="#fff" /><path d="M88 0v22h22z" fill="#d8d3cc" />
      <text x="12" y="26" fontSize="13" fontWeight="800" fill="#141216">FACTURA</text>
      {lineas([[12, 38, 52], [12, 48, 40], [12, 68, 48], [80, 68, 18], [12, 80, 40], [80, 80, 18], [12, 92, 52], [80, 92, 18]])}
      <path d="M12 106h86" stroke="#141216" strokeWidth="2" /><rect x="62" y="116" width="36" height="9" fill="#e23b2e" />
    </svg>
  ),
  pedido: (
    <svg viewBox="0 0 150 74">
      <path d="M14 0h124q12 0 12 12v50q0 12-12 12H26q-12 0-12-12V14L0 0z" fill="#d6f5cf" />
      <text x="26" y="25" fontSize="12.5" fontWeight="600" fill="#16351a">Hola, necesito</text>
      <text x="26" y="42" fontSize="12.5" fontWeight="600" fill="#16351a">40 cajas grandes</text>
      <path d="M112 60l4 4 8-9M119 62l2 2 8-9" fill="none" stroke="#2f8fd0" strokeWidth="2" />
    </svg>
  ),
  certificado: (
    <svg viewBox="0 0 160 120">
      <rect width="160" height="120" fill="#fff" /><rect x="6" y="6" width="148" height="108" fill="none" stroke="#141216" strokeWidth="3" />
      <text x="80" y="33" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#141216">CERTIFICADO</text>
      <path d="M34 48h92M46 59h68" stroke="#b5afa8" strokeWidth="4" />
      <path d="M70 88l-7 20 10-4 7 7 7-7 10 4-7-20z" fill="#a8231a" /><circle cx="80" cy="83" r="15" fill="#e23b2e" />
      <path d="M73 83l5 5 9-10" fill="none" stroke="#fff" strokeWidth="3.5" />
    </svg>
  ),
  planilla: (
    <svg viewBox="0 0 160 106">
      <rect width="160" height="106" fill="#fff" /><rect width="160" height="20" fill="#1f7a4d" /><rect y="20" width="26" height="86" fill="#e6ebe7" />
      <path d="M0 41.5h160M0 63h160M0 84.5h160M26 20v86M71 20v86M116 20v86" stroke="#c3cdc6" strokeWidth="1.5" />
      {lineas([[34, 29, 26], [79, 29, 22], [34, 50, 20], [79, 50, 28], [124, 50, 24], [34, 72, 28], [124, 72, 20], [79, 93, 24]], '#8f9b93')}
      <rect x="71" y="63" width="45" height="21.5" fill="#fbdad6" stroke="#e23b2e" strokeWidth="2.5" />
    </svg>
  ),
  correo: (
    <svg viewBox="0 0 140 92">
      <rect width="140" height="92" fill="#f3e2c7" /><path d="M0 92l54-46h32l54 46z" fill="#e6cfa9" />
      <path d="M0 0h140L78 54q-8 7-16 0z" fill="#fbf0dc" stroke="#d9bf95" strokeWidth="1.5" /><circle cx="70" cy="44" r="10" fill="#e23b2e" />
    </svg>
  ),
  boleta: (
    <svg viewBox="0 0 74 142">
      <path d="M0 0h74v136l-9.25 6-9.25-6-9.25 6-9.25-6-9.25 6-9.25-6-9.25 6L0 136z" fill="#fff" />
      <text x="37" y="21" textAnchor="middle" fontSize="12" fontWeight="800" fill="#141216">BOLETA</text>
      {lineas([[10, 32, 54], [10, 46, 30], [50, 46, 14], [10, 58, 24], [50, 58, 14], [10, 70, 30], [50, 70, 14]])}
      <path d="M10 84h54" stroke="#141216" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M12 96v26M17 96v26M21 96v26M28 96v26M33 96v26M36 96v26M43 96v26M49 96v26M53 96v26M60 96v26" stroke="#141216" strokeWidth="2.5" />
    </svg>
  ),
  nota: (
    <svg viewBox="0 0 100 100">
      <path d="M0 0h100v78L78 100H0z" fill="#ffc2b8" /><path d="M100 78H78v22z" fill="#e99a8e" />
      <text x="12" y="34" fontSize="15" fontWeight="700" fill="#4d1711">Llamar a</text>
      <text x="12" y="54" fontSize="15" fontWeight="700" fill="#4d1711">bodega</text>
      <path d="M12 63q20-6 46 0" fill="none" stroke="#4d1711" strokeWidth="2.5" />
    </svg>
  ),
}

export type Documento = keyof typeof documentos
