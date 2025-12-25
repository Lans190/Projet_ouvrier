import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { BackgroundProvider } from "@/components/background-provider"
import { BackgroundSelector } from "@/components/background-selector"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeSelector } from "@/components/theme-selector"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SenegalServices - Trouvez des Experts Locaux",
  description: "Connectez-vous avec des artisans vérifiés au Sénégal",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.className} font-sans antialiased`}>
        <ThemeProvider>
          <BackgroundProvider>
            {children}
            <BackgroundSelector />
            <ThemeSelector />
          </BackgroundProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
