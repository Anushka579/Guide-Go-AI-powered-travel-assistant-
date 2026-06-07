"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { DestinationGrid } from "@/components/destination-grid"
import { FeaturedStats } from "@/components/featured-stats"
import { TrustSection } from "@/components/trust-section"
import { Footer } from "@/components/footer"
import { LoadingSpinner } from "@/components/loading-spinner"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <FeaturedStats />
      <DestinationGrid />
      <TrustSection />
      <Footer />
    </main>
  )
}
