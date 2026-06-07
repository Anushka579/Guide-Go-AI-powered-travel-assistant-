import { Star } from "lucide-react"

interface RestaurantCardProps {
  restaurant: {
    id: string
    name: string
    cuisine_type: string
    rating: number
    price_range: string
    specialties: string[]
  }
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden group">
      <div className="h-40 bg-gradient-to-br from-[#FF6B35]/30 to-orange-100 flex items-center justify-center">
        <span className="text-5xl">🍽️</span>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#FF6B35] transition">{restaurant.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{restaurant.cuisine_type}</p>
          </div>
          <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
            <Star size={14} className="fill-yellow-500 text-yellow-500" />
            <span className="text-sm font-semibold text-gray-900">{restaurant.rating}</span>
          </div>
        </div>

        <p className="text-[#FF6B35] font-semibold mb-4">{restaurant.price_range}</p>

        <div className="space-y-2 mb-6">
          {restaurant.specialties.slice(0, 2).map((specialty, idx) => (
            <div key={idx} className="text-xs bg-orange-100 text-[#FF6B35] px-2 py-1 rounded inline-block mr-2">
              {specialty}
            </div>
          ))}
        </div>

        <button className="w-full py-2 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-[#E55A2B] transition">
          Reserve Table
        </button>
      </div>
    </div>
  )
}
