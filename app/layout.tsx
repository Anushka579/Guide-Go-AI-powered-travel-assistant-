import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "GuideGo - AI Travel Assistant for Maharashtra",
  description:
    "Smart travel assistant for Maharashtra. Explore destinations, get AI-powered itineraries, find hotels and restaurants, and plan your perfect trip.",
  keywords: "travel, maharashtra, tourism, AI chatbot, itinerary planner",
  authors: [{ name: "GuideGo" }],
  creator: "GuideGo",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://guidego.io",
    title: "GuideGo - AI Travel Assistant",
    description: "Plan your Maharashtra adventure with AI",
    siteName: "GuideGo",
  },
  twitter: {
    card: "summary_large_image",
    title: "GuideGo - AI Travel Assistant",
    description: "Explore Maharashtra like never before",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "light",
  themeColor: "#FF6B35",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_geist.className} font-sans antialiased`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
