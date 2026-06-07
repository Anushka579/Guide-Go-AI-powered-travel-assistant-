"use client"

export function FeaturedStats() {
  const stats = [
    {
      number: "3",
      label: "Destinations",
      icon: "🗺️",
    },
    {
      number: "50+",
      label: "Itineraries",
      icon: "📝",
    },
    {
      number: "100+",
      label: "Hotels & Restaurants",
      icon: "🏨",
    },
    {
      number: "24/7",
      label: "AI Support",
      icon: "🤖",
    },
  ]

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#FF6B35]/5 to-[#9D4EDD]/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-2xl font-bold text-gray-900">{stat.number}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
