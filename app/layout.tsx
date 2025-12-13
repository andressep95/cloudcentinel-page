import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CloudCentinel – Optimiza tu currículum con IA",
  description:
    "Transforma tu CV en un documento profesional, claro y compatible con sistemas ATS. Optimización con inteligencia artificial, control total del usuario y exportación en PDF formato Harvard.",
  keywords: ["currículum", "CV", "optimización", "inteligencia artificial", "ATS", "empleo", "trabajo", "Harvard"],
  authors: [{ name: "CloudCentinel" }],
  openGraph: {
    title: "CloudCentinel – Optimiza tu currículum con IA",
    description: "Transforma tu CV en un documento profesional y compatible con sistemas ATS.",
    type: "website",
    locale: "es_ES",
    siteName: "CloudCentinel",
  },
  twitter: {
    card: "summary_large_image",
    title: "CloudCentinel – Optimiza tu currículum con IA",
    description: "Transforma tu CV en un documento profesional y compatible con sistemas ATS.",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1f" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
