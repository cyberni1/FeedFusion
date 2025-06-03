import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FeedFusion | Futtermittel-Rezeptur & Deklaration",
  description: "Automatisierte Rezepturberechnung und rechtskonforme Deklaration von Futtermitteln gemäß EU-Verordnung",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow">{children}</main>
          <footer className="text-gray-800 py-6" style={{ backgroundColor: "#CECECE" }}>
            <div className="container mx-auto px-6">
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-between">
                <div className="flex items-center gap-3 mb-4 md:mb-0">
                  <img src="/images/feedfusion-logo.png" alt="FeedFusion Logo" className="h-[60px] w-auto" />
                </div>
                <div className="flex flex-col items-center md:items-end gap-4">
                  <div className="flex items-center gap-6">
                    <a
                      href="/help"
                      className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      Hilfe
                    </a>
                    <div className="text-center md:text-right">
                      <p className="text-sm">FeedFusion™ Ein Software von Ehmer Consulting</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-center mt-2">
                    <img src="/images/ssl-secure-badge.png" alt="SSL Secure Connection" className="h-12 w-auto" />
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
