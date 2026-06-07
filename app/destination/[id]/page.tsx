"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import { maharashtraDestinations, getDestinationByName } from "@/lib/maharashtra-destinations"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ItineraryCard } from "@/components/itinerary-card"
import { ArrowLeft, Calendar, ThermometerSun } from "lucide-react"
import Link from "next/link"

interface Destination {
  id: string
  name: string
  description: string
  bestSeason: string
  temperature: string
  highlights: string[]
  imageUrl: string
}

interface Itinerary {
  id: string
  title: string
  duration_days: number
  description: string
  estimated_cost: string
  difficulty_level: string
}

interface Hotel {
  id: string
  name: string
  rating: number
  price_per_night: string
  amenities: string[]
}

interface Restaurant {
  id: string
  name: string
  cuisine_type: string
  rating: number
  price_range: string
  specialties: string[]
}

export default function DestinationDetailPage() {
  const params = useParams()
  const destinationId = params.id as string

  const [destination, setDestination] = useState<Destination | null>(null)
  const [itineraries, setItineraries] = useState<Itinerary[]>([])
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)



  useEffect(() => {
    const fetchData = async () => {
      try {
        // Find destination from static data
        const foundDest = maharashtraDestinations.find(
          (d) => d.id === destinationId || d.name.toLowerCase() === destinationId.toLowerCase(),
        )

        if (foundDest) {
          setDestination({
            id: foundDest.id,
            name: foundDest.name,
            description: foundDest.description,
            bestSeason: foundDest.bestSeason,
            temperature: foundDest.temperature,
            highlights: foundDest.highlights,
            imageUrl: foundDest.imageUrl,
          })

          // Generate sample itineraries based on destination
          setItineraries([
            {
              id: "1",
              title: `Complete ${foundDest.name} Experience`,
              duration_days: parseInt(foundDest.duration) || 3,
              description: `Explore the best of ${foundDest.name} in this comprehensive tour covering all major attractions.`,
              estimated_cost: foundDest.budget,
              difficulty_level: "Easy",
            },
          ])

          // Map static hotels to component format
          setHotels([])

          // Map restaurants
          if (foundDest.foodSpecialties) {
             setRestaurants([])
          }

        }
      } catch (err) {
        console.error("Error fetching destination data:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [destinationId])

  if (loading) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <p className="text-xl text-gray-600">Loading destination details...</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!destination) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <p className="text-xl text-gray-600">Destination not found</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Image Banner */}
      <div className="pt-20 relative h-96 bg-gray-900 overflow-hidden">
        <img
          src={destination.imageUrl || "/placeholder.svg"}
          alt={destination.name}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-white to-orange-50">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/destinations"
            className="flex items-center gap-2 text-[#FF6B35] font-semibold mb-6 hover:opacity-80 transition"
          >
            <ArrowLeft size={20} />
            Back to Destinations
          </Link>

          <div className="grid md:grid-cols-2 gap-8 items-start pb-16">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-4">{destination.name}</h1>
              <p className="text-lg text-gray-600 mb-6">{destination.description}</p>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
                  <Calendar className="text-[#FF6B35] mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Best Season</p>
                    <p className="font-semibold text-gray-900">{destination.bestSeason}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
                  <ThermometerSun className="text-[#FF6B35] mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Temperature</p>
                    <p className="font-semibold text-gray-900">{destination.temperature}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-72 bg-gradient-to-br from-[#FF6B35]/20 to-[#9D4EDD]/20 rounded-2xl flex items-center justify-center text-6xl overflow-hidden shadow-lg">
              <img 
                src={destination.imageUrl || "/placeholder.svg"}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Highlights */}
          {destination.highlights && destination.highlights.length > 0 && (
            <div className="pb-16 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Highlights</h3>
              <div className="flex flex-wrap gap-2">
                {destination.highlights.map((highlight, idx) => (
                  <span key={idx} className="px-4 py-2 bg-orange-100 text-[#FF6B35] rounded-full font-medium text-sm">
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Itineraries */}
      {itineraries.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Curated Itineraries</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {itineraries.map((itinerary) => (
                <ItineraryCard key={itinerary.id} itinerary={itinerary} destinationId={destinationId} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
