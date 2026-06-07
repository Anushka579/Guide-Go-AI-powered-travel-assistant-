"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DestinationGrid } from "@/components/destination-grid"

export default function DestinationsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Explore Maharashtra</h1>
          <p className="text-lg text-gray-600">Discover amazing destinations and plan your perfect trip</p>
        </div>
      </div>
      <DestinationGrid />
      <Footer />
    </main>
  )
}
