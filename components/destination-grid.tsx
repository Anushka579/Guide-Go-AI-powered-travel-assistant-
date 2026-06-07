"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Calendar, ThermometerSun, Sparkles } from "lucide-react"
import { maharashtraDestinations } from "@/lib/maharashtra-destinations"

interface Destination {
  id: string
  name: string
  description: string
  best_season: string
  avg_temperature: string
  highlights: string[]
  image_url: string // Added image_url to interface
}

export function DestinationGrid() {
  const [destinations, setDestinations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Convert the maharashtraDestinations data to the format needed
    const convertedDests = maharashtraDestinations.map((dest) => ({
      id: dest.id,
      name: dest.name,
      description: dest.description,
      best_season: dest.bestSeason,
      avg_temperature: dest.temperature,
      highlights: dest.highlights,
      image_url: dest.imageUrl,
      category: dest.category,
      attractions: dest.attractions,
    }))
    setDestinations(convertedDests)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Discover Destinations</h2>
            <p className="text-xl text-gray-600">Loading destinations...</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse"
              >
                <div className="h-56 bg-gray-200" />
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Discover Maharashtra's Hidden Gems</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore 25+ incredible destinations across Maharashtra - from beaches and heritage sites to wildlife sanctuaries and hill stations. Let our AI assistant help you plan the perfect trip!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Link key={destination.id} href={`/destination/${destination.id}`}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full flex flex-col cursor-pointer">
                <div className="h-56 relative overflow-hidden">
                  <Image
                    src={destination.image_url || "/placeholder.svg"}
                    alt={`${destination.name} - ${destination.highlights?.[0] || "scenic view"}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">{destination.name}</h3>
                    <p className="text-white/90 text-sm mt-1 drop-shadow">{destination.highlights?.[0]}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-2">
                    {destination.description.split("-")[0].trim()}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <Calendar size={18} className="text-[#FF6B35] mt-0.5 shrink-0" />
                      <span className="text-sm text-gray-700">{destination.best_season}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <ThermometerSun size={18} className="text-[#FF6B35] mt-0.5 shrink-0" />
                      <span className="text-sm text-gray-700">{destination.avg_temperature}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights?.slice(1, 3).map((highlight, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-orange-100 text-[#FF6B35] px-2 py-1 rounded-full font-medium"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                    <div className="w-8 h-8 bg-[#FF6B35]/10 rounded-full flex items-center justify-center group-hover:bg-[#FF6B35] group-hover:text-white transition">
                      <Sparkles size={16} />
                    </div>
                  </div>
                </div>

                {/* Hover CTA */}
                <div className="px-6 pb-6">
                  <button className="w-full py-2 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-[#E55A2B] transition opacity-0 group-hover:opacity-100">
                    Explore {destination.name}
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
