"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { maharashtraDestinations } from "@/lib/maharashtra-destinations"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArrowLeft, Clock, DollarSign, MapPin, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/hooks/use-auth"

export default function ItineraryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const destinationId = params.id as string
  const itineraryId = params.itineraryId as string

  const [destination, setDestination] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const foundDest = maharashtraDestinations.find(
      (d) => d.id === destinationId || d.name.toLowerCase() === destinationId.toLowerCase(),
    )

    if (foundDest) {
      setDestination(foundDest)
    }
    setLoading(false)
  }, [destinationId])

  const handleStartPlanning = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isAuthenticated) {
      e.preventDefault()
      router.push("/auth/login?redirect=/chat")
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <p className="text-xl text-gray-600">Loading itinerary details...</p>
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
          <p className="text-xl text-gray-600">Itinerary not found</p>
        </div>
        <Footer />
      </main>
    )
  }

  const itinerary = {
    id: itineraryId,
    title: `Complete ${destination.name} Experience`,
    duration_days: parseInt(destination.duration) || 3,
    description: `Explore the best of ${destination.name} in this comprehensive tour covering all major attractions.`,
    estimated_cost: destination.budget,
    difficulty_level: "Easy",
  }

  // Sample itinerary schedule
  const dayWisePlans = Array.from({ length: itinerary.duration_days }, (_, i) => ({
    day: i + 1,
    title: `Day ${i + 1}: ${destination.attractions?.[i] || `Explore ${destination.name}`}`,
    activities: [
      `Morning: Visit ${destination.attractions?.[i] || "main attraction"}`,
      `Afternoon: Enjoy local cuisine and explore markets`,
      `Evening: Relax and experience local culture`,
    ],
  }))

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-white to-orange-50">
        <div className="max-w-4xl mx-auto">
          <Link
            href={`/destination/${destinationId}`}
            className="flex items-center gap-2 text-[#FF6B35] font-semibold mb-6 hover:opacity-80 transition"
          >
            <ArrowLeft size={20} />
            Back to {destination.name}
          </Link>

          <h1 className="text-5xl font-bold text-gray-900 mb-4">{itinerary.title}</h1>
          <p className="text-lg text-gray-600 mb-8">{itinerary.description}</p>

          {/* Key Info Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 text-[#FF6B35] mb-2">
                <Clock size={20} />
                <span className="font-semibold">Duration</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{itinerary.duration_days} Days</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 text-[#FF6B35] mb-2">
                <DollarSign size={20} />
                <span className="font-semibold">Budget</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{itinerary.estimated_cost}</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 text-[#FF6B35] mb-2">
                <MapPin size={20} />
                <span className="font-semibold">Difficulty</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{itinerary.difficulty_level}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Day-wise Itinerary */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Day-by-Day Itinerary</h2>

          <div className="space-y-6">
            {dayWisePlans.map((plan) => (
              <div key={plan.day} className="border-l-4 border-[#FF6B35] pl-6 py-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.title}</h3>
                <div className="space-y-3">
                  {plan.activities.map((activity, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-[#FF6B35] mt-0.5 shrink-0" />
                      <p className="text-gray-700">{activity}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      {destination.highlights && destination.highlights.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Must-See Highlights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {destination.highlights.map((highlight: string, idx: number) => (
                <div key={idx} className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
                  <div className="w-12 h-12 bg-[#FF6B35]/10 rounded-lg flex items-center justify-center text-2xl shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{highlight}</p>
                    <p className="text-sm text-gray-600 mt-1">Must-see attraction in {destination.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Book Your Trip?</h2>
          <p className="text-lg text-gray-600 mb-8">Get personalized recommendations from our AI chatbot</p>
          <Link
            href="/chat"
            onClick={handleStartPlanning}
            className="inline-block px-8 py-3 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-[#E55A2B] transition"
          >
            Start Planning with AI
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
