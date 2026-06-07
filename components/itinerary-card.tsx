import { Clock, DollarSign } from "lucide-react"
import Link from "next/link"

interface ItineraryCardProps {
  itinerary: {
    id: string
    title: string
    duration_days: number
    description: string
    estimated_cost: string
    difficulty_level: string
  }
  destinationId?: string
}

export function ItineraryCard({ itinerary, destinationId }: ItineraryCardProps) {
  const difficultyColor = {
    Easy: "bg-green-100 text-green-700",
    Moderate: "bg-yellow-100 text-yellow-700",
    Hard: "bg-red-100 text-red-700",
  }

  const color =
    difficultyColor[itinerary.difficulty_level as keyof typeof difficultyColor] || "bg-gray-100 text-gray-700"

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden group">
      <div className="h-40 bg-gradient-to-br from-[#FF6B35]/20 to-[#9D4EDD]/20 flex items-center justify-center">
        <span className="text-5xl">📅</span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#FF6B35] transition">
          {itinerary.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4">{itinerary.description}</p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Clock size={16} className="text-[#FF6B35]" />
            <span>{itinerary.duration_days} days</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <DollarSign size={16} className="text-[#FF6B35]" />
            <span>{itinerary.estimated_cost}</span>
          </div>
        </div>

        <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${color}`}>
          {itinerary.difficulty_level}
        </div>

        <Link 
          href={destinationId ? `/destination/${destinationId}/itinerary/${itinerary.id}` : `#`}
          className="w-full mt-4 py-2 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-[#E55A2B] transition block text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}
