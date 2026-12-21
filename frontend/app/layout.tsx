import './globals.css'

const produccion = process.env.GITHUB_REF_NAME === 'main'
const title = 'Innovación Radical | Automatización con IA para empresas en Chile'
const description = 'Automatizamos con IA tareas repetitivas de tu empresa, conectadas a los sistemas que ya usas. Auditoría a 12 UF + IVA y piloto en 4 a 6 semanas.'

export const metadata = {
  metadataBase: new URL('https://cimientodigital.cl'),
  other: { 'ir-revision': process.env.GITHUB_SHA ?? 'local' },
  title: produccion ? title : `Vista previa | ${title}`,
  description,
  openGraph: { title, description, url: '/', siteName: 'Innovación Radical', locale: 'es_CL', type: 'website' },
  robots: { index: produccion, follow: produccion },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="es-CL"><body>{children}</body></html>
}

