import type React from "react"
import type { Metadata } from "next"
import { Bebas_Neue, Archivo, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import "./globals.css"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
})

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Taller Mecánico en Barcelona | Restauración de Coches Americanos | Car Works BCN",
  description:
    "Taller mecánico especializado en coches clásicos, americanos y motos en Barcelona y La Llagosta. Mecánica, restauración, carrocería y pintura con estilo americano.",
  generator: "v0.app",
  keywords: [
    "taller mecánico Barcelona",
    "restauración coches americanos",
    "mecánica clásicos",
    "Car Works BCN",
    "La Llagosta",
  ],
  openGraph: {
    title: "Car Works BCN - Taller Mecánico Especializado",
    description: "Mecánica y restauración con estilo americano en Barcelona",
    locale: "es_ES",
    type: "website",
    siteName: "Car Works BCN",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${bebasNeue.variable} ${archivo.variable} ${inter.variable}`}>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
