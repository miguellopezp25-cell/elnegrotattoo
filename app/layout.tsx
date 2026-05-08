import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans"
})
const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  title: 'CHAPALAINK | Estudio de Tatuajes y Piercings en Chapala, Jalisco',
  description: 'El mejor estudio de tatuajes y piercings en Chapala, Jalisco. Arte corporal profesional, higiene garantizada y diseños personalizados. Agenda tu cita hoy.',
  keywords: ['tatuajes', 'piercings', 'chapala', 'jalisco', 'tattoo', 'estudio de tatuajes', 'body art'],
  authors: [{ name: 'CHAPALAINK' }],
  openGraph: {
    title: 'CHAPALAINK | Estudio de Tatuajes y Piercings',
    description: 'Arte corporal profesional en Chapala, Jalisco',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
