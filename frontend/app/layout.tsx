import './globals.css'

const produccion = process.env.GITHUB_REF_NAME === 'main'
const title = 'Cimiento Digital | Automatización con IA para empresas en Chile'
const description = 'Automatizamos con IA tareas repetitivas de tu empresa, conectadas a los sistemas que ya usas. Auditoría a 12 UF + IVA e implementación básica de Odoo en 5 semanas.'

export const metadata = {
  metadataBase: new URL('https://cimientodigital.cl'),
  other: { 'revision': process.env.GITHUB_SHA ?? 'local' },
  title: produccion ? title : `Vista previa | ${title}`,
  description,
  openGraph: { title, description, url: '/', siteName: 'Cimiento Digital', locale: 'es_CL', type: 'website' },
  robots: { index: produccion, follow: produccion },
}

// Corre antes de pintar para que no se vea un destello del otro tema.
// Sin una elección guardada, sigue la preferencia del sistema.
const TEMA = `(function () {
  var t
  try { t = localStorage.getItem('tema') } catch (e) {}
  if (t !== 'claro' && t !== 'oscuro') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'
  document.documentElement.dataset.tema = t
})()`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: TEMA }} /></head>
      <body>{children}</body>
    </html>
  )
}

