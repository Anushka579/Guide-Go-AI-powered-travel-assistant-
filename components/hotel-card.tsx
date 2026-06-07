import { Star } from "lucide-react"

interface HotelCardProps {
  hotel: {
    id: string
    name: string
    rating: number
    price_per_night: string
    amenities: string[]
  }
}

export function HotelCard({ hotel }: HotelCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden group">
      <div className="h-40 bg-gradient-to-br from-[#004E89]/20 to-[#9D4EDD]/20 flex items-center justify-center">
        <span className="text-5xl">🏨</span>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 flex-1 group-hover:text-[#FF6B35] transition">{hotel.name}</h3>
          <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
            <Star size={14} className="fill-yellow-500 text-yellow-500" />
            <span className="text-sm font-semibold text-gray-900">{hotel.rating}</span>
          </div>
        </div>

        <p className="text-[#FF6B35] font-semibold mb-4">{hotel.price_per_night} per night</p>

        <div className="space-y-2 mb-6">
          {hotel.amenities.slice(0, 3).map((amenity, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-1.5 h-1.5 bg-[#FF6B35] rounded-full"></div>
              <span>{amenity}</span>
            </div>
          ))}
        </div>

        <button className="w-full py-2 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-[#E55A2B] transition">
          Book Now
        </button>
      </div>
    </div>
  )
}
